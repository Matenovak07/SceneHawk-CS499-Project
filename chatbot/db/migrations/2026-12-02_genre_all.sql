-- 2026-12-02: several genres mean films with ALL of them, when there are enough.
--
-- "A moving war drama" asks for War and Drama. match_films used to keep films
-- with ANY of the asked-for genres, so the large Drama genre filled the results
-- with non-war dramas. Now it keeps films with every asked-for genre when at
-- least k (default 6) such films exist; otherwise films with any of them, as
-- before; otherwise no genre filter. genre_relaxed is true whenever the filter
-- was loosened from what was asked, so the page can say so.
--
-- Only the genre filter changes. Feelings, story matching, ranking and the
-- quoted evidence are as in 2026-11-15_evidence_quote.sql.
--
-- Run once in the Supabase SQL editor, after 2026-11-15_evidence_quote.sql.
-- Safe to re-run. To undo, re-run 2026-11-15_evidence_quote.sql. The function's
-- signature is unchanged, so its grants (2026-11-06_search.sql) still apply.

create or replace function match_films(
    p_feelings       text[]  default '{}',
    p_avoid          text[]  default '{}',
    p_story_terms    text[]  default '{}',
    p_genres         text[]  default '{}',
    p_not_genres     text[]  default '{}',
    p_feeling_weight real    default 0.5,
    p_k              integer default 6
)
returns table (
    tmdb_id         integer,
    title           text,
    year            integer,
    genres          text[],
    overview        text,
    vote_average    real,
    review_count    integer,
    feeling_score   real,
    story_score     real,
    score           real,
    feelings        jsonb,
    evidence        text,
    evidence_feeling text,
    low_confidence  boolean,
    genre_relaxed   boolean,
    model_version   text
)
language plpgsql stable security definer
set search_path = public
as $$
#variable_conflict use_column
declare
    q        tsquery;
    relaxed  boolean := false;
    w        real := least(greatest(coalesce(p_feeling_weight, 0.5), 0), 1);
    k        integer := least(greatest(coalesce(p_k, 6), 1), 25);
    want     text[] := coalesce(p_feelings, '{}');
    avoid    text[] := coalesce(p_avoid, '{}');
    keep     text[] := coalesce(p_genres, '{}');
    drop_g   text[] := coalesce(p_not_genres, '{}');
    need_all boolean := false;
    terms    text[];
begin
    -- Story words: letters and digits only, so user text can't break the query.
    select coalesce(array_agg(distinct t), '{}') into terms
      from unnest(coalesce(p_story_terms, '{}')) as t
     where t ~ '^[a-z0-9]{2,30}$';
    if cardinality(terms) > 0 then
        -- OR the words together: a film matching some of them still counts.
        q := to_tsquery('english', array_to_string(terms, ' | '));
    end if;

    -- Genre filter, loosened one step at a time while it leaves too few films:
    --   1. films with ALL the asked-for genres ("war drama" = War and Drama);
    --   2. films with ANY of them (flagged as relaxed when more than one was asked);
    --   3. no genre filter (flagged as relaxed).
    if cardinality(keep) > 1 and (
        select count(*) from films f
         where f.genres @> keep and not (f.genres && drop_g)
    ) >= k then
        need_all := true;
    elsif cardinality(keep) > 0 and (
        select count(*) from films f
         where f.genres && keep and not (f.genres && drop_g)
    ) >= k then
        relaxed := cardinality(keep) > 1;
    elsif cardinality(keep) > 0 then
        relaxed := true;
        keep := '{}';
    end if;

    return query
    with cand as (
        select f.* from films f
         where (cardinality(keep) = 0
                or (need_all and f.genres @> keep)
                or (not need_all and f.genres && keep))
           and not (f.genres && drop_g)
    ),
    best as (       -- the top score any film has, per feeling
        select ff.feeling, max(ff.score) as m
          from film_feelings ff group by ff.feeling
    ),
    feel as (
        select ff.tmdb_id,
               avg(ff.score / nullif(b.m, 0)) filter (where ff.feeling = any (want))  as want_s,
               avg(ff.score / nullif(b.m, 0)) filter (where ff.feeling = any (avoid)) as avoid_s
          from film_feelings ff join best b using (feeling)
         where ff.tmdb_id in (select c.tmdb_id from cand c)
         group by ff.tmdb_id
    ),
    story as (
        select c.tmdb_id,
               case when q is null then 0
                    else ts_rank_cd(c.search_tsv, q, 32) end as fts,
               (select count(*) from film_keywords kw
                 where kw.tmdb_id = c.tmdb_id and kw.keyword = any (terms))::real
                 / greatest(cardinality(terms), 1) as kw_s
          from cand c
    ),
    story_n as (
        select s.tmdb_id,
               0.8 * coalesce(s.fts / nullif(max(s.fts) over (), 0), 0)
             + 0.2 * s.kw_s as s_score
          from story s
    ),
    scored as (
        -- A film scored from 1-3 reviews is pulled toward 0, so it can't top
        -- the feeling ranking on one lucky review: x 0.25 at 1 review,
        -- 0.77 at 10, 0.91 at 30.
        select c.*,
               (coalesce(fe.want_s, 0)  * c.review_count / (c.review_count + 3.0))::real as f_score,
               (coalesce(fe.avoid_s, 0) * c.review_count / (c.review_count + 3.0))::real as a_score,
               coalesce(sn.s_score, 0)::real as s_score
          from cand c
          left join feel fe on fe.tmdb_id = c.tmdb_id
          left join story_n sn on sn.tmdb_id = c.tmdb_id
    ),
    ranked as (
        select s.*,
               (case
                  when cardinality(want) = 0 and cardinality(terms) = 0 then 0
                  when cardinality(want) = 0 then s.s_score
                  when cardinality(terms) = 0 then s.f_score
                  else w * s.f_score + (1 - w) * s.s_score
                end - 0.5 * s.a_score)::real as total
          from scored s
    ),
    top as (
        select r.* from ranked r
         order by r.total desc, r.vote_count desc nulls last
         limit k
    )
    select t.tmdb_id, t.title, t.year, t.genres, t.overview, t.vote_average,
           t.review_count,
           round(t.f_score::numeric, 3)::real,
           round(t.s_score::numeric, 3)::real,
           round(greatest(t.total, 0)::numeric, 3)::real,
           -- The film's scores for the requested feelings, or its top 3.
           coalesce((
               select jsonb_object_agg(x.feeling, round(x.score::numeric, 3))
                 from (select ff.feeling, ff.score from film_feelings ff
                        where ff.tmdb_id = t.tmdb_id
                          and (cardinality(want) = 0 or ff.feeling = any (want))
                        order by ff.score desc limit 3) x
           ), '{}'::jsonb),
           ev.snippet,
           ev.feeling,
           t.review_count < 20,
           relaxed,
           ev.model_version
      from top t
      left join lateral (
          -- Quote the review the model was surest about for the best feeling,
          -- centred on a cue word for that feeling when there is one.
          select ff.feeling, ff.model_version,
                 evidence_snippet(r.text, ff.feeling) as snippet
            from film_feelings ff
            left join reviews r on r.review_id = ff.evidence_review_id
           where ff.tmdb_id = t.tmdb_id
             and (cardinality(want) = 0 or ff.feeling = any (want))
           order by ff.score desc
           limit 1
      ) ev on true
     order by t.total desc, t.vote_count desc nulls last;
end;
$$;
