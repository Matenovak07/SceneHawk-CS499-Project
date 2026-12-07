# SceneHawk

**Find films by how they feel, not just what they are about.**

CSCI 49900, Hunter College (CUNY) · Group 3: Mate Novak, Roger Su, Apurba Acharya

## At a glance

| | |
| --- | --- |
| Films with a feelings profile | **2,871** |
| Reviews scored by our own model | **36,680** |
| Feelings on the fixed list | **21** (28 agreed, 7 rarest folded in) |
| Reviews labelled by a language model | **3,898**, for about $0.30 |
| Training labels double-checked by hand | **1,000** (123 fixed) |
| Hand-labelled answer key | **111** reviews, never trained on |
| Model score on the answer key | **0.637** with RoBERTa-large, mean of 3 runs (macro-F1 over the 11 feelings with ≥ 3 team-labelled examples; GPT 5.5: 0.723 ± 0.018, also a mean of 3 runs) |

The website's [About page](web/src/app/about/page.tsx) (`/about`) tells the
same story for visitors: what makes SceneHawk different, how it works, and how
the model has improved.

## What SceneHawk does

Most film search works on genre, cast and ratings. People often want
something else: *"something cozy for a rainy Sunday"*, *"a tense slow-burn
that builds dread"*, *"sad, but it ends hopeful"*.

SceneHawk takes a request like that in plain English and returns a short list
of films, each with the reason it matches. It handles three kinds of request:

- **Feeling** — "I want something unsettling and lonely"
- **Story** — "a heist that goes wrong"
- **Both, with or without a genre** — "a hopeful sci-fi about first contact"

What sets it apart:

- **Personalized discovery:** Helps users find films based on mood, atmosphere, and emotional experience rather than relying only on genres or plot summaries.
- **Transparent recommendations:** Provides matching scores and review evidence so users can understand why each film was recommended.
- **Research-driven design:** Combines a fine-tuned feelings model with story matching and systematic evaluation against general-purpose chatbots.

## Why not just ask a chatbot?

A general LLM knows a little about every film and answers from memory. It has
no fixed measure of how a film feels, so its picks vary from one ask to the
next and cannot be checked.

SceneHawk is narrow on purpose:

- **Our own model.** We fine-tune an open-source model for one job: reading a
  movie review and scoring the feelings the viewer had.
- **A fixed feelings table.** Every film gets a 0–1 score for each feeling on
  one shared list, built from many reviews. The same film always has the same
  scores.
- **Evidence with every pick.** Results show the matching feeling scores and a
  short review snippet, so a recommendation can be checked.
- **A measured comparison.** We test our model against a general LLM and
  report the numbers, including where we lose.

## How the pipeline works

There are two halves. The **build** half runs ahead of time and fills the
database. The **query** half runs each time someone asks for a film.

### Build: filling the database (offline)
 
```
Reviews ──▶ Feelings model (ours) ──▶ scores per review ──▶ average per film ──▶ FEELINGS TABLE

Descriptions + genres ──▶ keywords + full-text index ───────────────────────▶ DESCRIPTION TABLE
```

1. **Collect.** For each film: reviews, description, genres and basic facts.
2. **Score feelings.** Our fine-tuned model reads every review and outputs a
   0–1 score for each feeling on the list.
3. **Average per film.** Review scores are averaged into one row per film. The
   review count is stored too, so films with few reviews can be labeled
   "low confidence".
4. **Index the story.** Each film's title, description and genres get a
   full-text search index in Postgres, and its most distinctive description
   keywords (TF-IDF) plus genres are stored for matching. No embedding model
   or API key is needed.

### Query: answering a request (live)

```
                         user prompt
                              │
                        Prompt reader
            ┌─────────────────┼─────────────────┐
            ▼                 ▼                 ▼
         genre          feeling words       story words
            │                 │                 │
       Genre filter     Feeling match     Description match
      (hard filter)   (feelings table)   (description table)
            │                 └────────┬────────┘
            │                          ▼
            └──────────────▶    Combine scores
                                       ▼
                         Top films + why each fits
```

1. **Read the prompt.** Pull out any genre, the feeling words and the story
   words.
2. **Map feeling words.** Words outside our list are mapped onto it, so
   "gloomy" lands on the right column.
3. **Filter by genre.** Only when the user names one. Films with several
   genres are kept, "not horror" is respected, and the filter loosens if too
   few films are left.
4. **Match feelings.** Score each remaining film against the requested
   feelings using the feelings table.
5. **Match the story.** Score each film on how close its description is to the
   story words.
6. **Combine.** Blend the two scores. The weights follow the prompt: a request
   that is mostly feeling leans on the feelings table, and one that is mostly
   plot leans on the description.
7. **Explain.** Return the top films with their matching scores and a short
   review snippet.

## The feelings model

This is the part of SceneHawk we train ourselves.

| Step | What we do |
| --- | --- |
| **Feelings list** | Fix 20–30 feelings, each with a one-line definition and an example. These are the model's outputs and the table's columns. |
| **Labeling guide** | One main rule: label what the viewer *felt while watching*, not whether they liked the film. |
| **Training labels** | DeepSeek labels about 3,100 usable reviews using the guide. The team hand-checked 1,000 of its training labels and fixed 123, and separately checked 100 more for the answer key's spot-check rows. |
| **Answer key** | The team's hand labels on 111 reviews. The model never trains on these. |
| **Fine-tune** | Start from `distilroberta-base` on Hugging Face and fine-tune it in Google Colab so it outputs a 0–1 score per feeling. |
| **Improve** | Find the feelings the model confuses, fix bad labels, add examples, retrain. |
| **Freeze** | Save the final weights where the whole team and the app can load them. |

The large LLM is used only to create training examples. In the running system,
feelings are scored by our model.

## How the labels were made

The model can only be as good as its labels, so most of the early weeks went
here.

1. **A fixed feelings list.** 28 feelings in six groups (fear and tension,
   sadness and loss, warmth and uplift, excitement and wonder, reflection,
   discomfort and anger), frozen on 18 October.
2. **A written guide.** The main rule: label what the viewer *felt while
   watching*, not whether they liked the film. Every disagreement became a
   written rule in guide v2. Some examples:

   | Case | Rule |
   | --- | --- |
   | "Funny", "scary", "haunting" | Effect words count |
   | "Great", "awful", "boring" | Verdicts, not feelings: no label |
   | Laughing at a bad film | Counts as amused |
   | Anger at a bad film | No label; anger at what the film *shows* counts |
   | A character's fear in a plot summary | Not the viewer's feeling |
   | Nostalgic | Only when the film takes the viewer back to their own past |

3. **Hand labels first.** The team labelled 111 reviews, with shared reviews
   between labellers to compare. These became the answer key.
4. **A language model for scale.** DeepSeek labelled 3,898 reviews with the
   same guide, quoting the words behind every feeling. It was piloted on the
   111 first (two rounds, 74–93% exact match) and spot-checked on 100 more
   (78% match).
5. **Split by film.** Learning, checking and exam sets share no film, so the
   model cannot memorise a movie instead of learning feelings.
6. **Checked again.** The team checked 1,000 training labels by hand and fixed
   123, and added 150 hand-labelled reviews aimed at weak feelings.

## Evaluation

Two tests, both reported in full:

1. **Model test.** Our model and a general LLM both label the hand-made answer
   key. We compare accuracy feeling by feeling.
2. **Blind test.** 30 prompts (feeling-only, story-only, mixed, with a genre,
   with a "not") are run through SceneHawk and one or two general chatbots.
   At least five people outside the team rate the results without knowing
   which system produced which.

### Model test so far

Macro-F1 over the 11 feelings with at least 3 examples in the team's 111
hand-labelled reviews:

| System | Score |
| --- | --- |
| Word-based baseline (TF-IDF) | 0.226 |
| Our model, first version (6 epochs) | 0.401 |
| Our model, retrained 11/08/26 (12 epochs, start + end of long reviews) | 0.503 |
| Our model, `roberta-base`, 11/21/26 (21 merged feelings, + 150 hand labels, mean of 3 runs) | 0.557 ± 0.027 |
| **Our model, `roberta-large`** (355M parameters, mean of 3 runs) | **0.637 ± 0.027** |
| GPT 5.5 (mean of 3 runs) | 0.723 ± 0.018 |

On one consistent basis, the 21 merged feelings for every system, the
progression is: word counting 0.279, the previous version 0.489,
`roberta-base` 0.557 ± 0.027 and `roberta-large` 0.637 ± 0.027 (each the mean
of three runs), against GPT 5.5 at 0.723 ± 0.018. GPT's lead fell from 0.23 to 0.09.
GPT 5.5 took the test three times with the same prompt, like our three
training runs: 0.740, 0.704 and 0.726.

The word counting model 0.157 and the first version 0.311. Those two were
measured on the wider test, all 206 answer-key reviews and 18 feelings, before
the two answer-key fixes of 11/08/26 (commit `e937456`). The later bars,
0.503 and 0.637, are on the team's 111 reviews, as in the table above.

The practice-set experiment that picked the bigger model (mean average
precision on the 454 checking reviews, one run each, same seed):

| | `distilroberta` (82M) | `roberta-base` (125M) | `roberta-large` (355M) |
| --- | --- | --- | --- |
| Old labels, 2,643 reviews | 0.484 | 0.522 | not run |
| + 150 new labels, 2,793 reviews | 0.516 | 0.565 | **0.598** |

What we learned: bigger helps at every step, labels aimed at weak feelings
help both models, and one run is not enough, since the seed alone moves the
test score by up to 0.05. Biggest per-feeling gains from base to large:
`moved` 0.35 → 0.56 and `joyful` 0.43 → 0.64. Strongest feeling: `amused`
(0.83); weakest: `heartwarming` (0.54).

Every version was picked on the separate checking reviews, not on this test.
The 11/21/26 seeds scored 0.526, 0.570 and 0.574 alone (mean 0.557 ± 0.027), so a
different seed moves the score by a few points. Scores up to 0.503 are on the
original 28 feelings; from 0.557 on, on the 21 merged ones, where GPT 5.5's
first run scores 0.740 rather than 0.735 (see
[chatbot/scripts/README.md](chatbot/scripts/README.md)).

GPT's instructions were refined on these same reviews, so its lead may be
inflated. The method and the wider comparison are in
[chatbot/scripts/README.md](chatbot/scripts/README.md).

## Project status

| Piece | Status |
| --- | --- |
| Website (search, chat, film pages) | Built, deployed on Vercel |
| Chat page | Answers from the feelings and description tables in Supabase (no separate server) |
| Story matching on descriptions | Built |
| Review collection and labeling | Done |
| Feelings model | `roberta-large`, mean of 3 runs: 0.637 on the answer key. The website uses the three runs' scores averaged together, which scores 0.670 on the same test |
| Feelings table | Filled 12/02/26 by the 3-run `roberta-large` average (`robertalarge_e12_headtail_f21_seedavg3-20261129`), all 2,871 films (`fill_feelings_table.ipynb`, step 12) |
| Genre filter, feeling match, combined scoring | Built (`match_films()` in Supabase) |
| Results screen with scores and evidence | Built on the chat page |
| About page | Built (`/about`): numbers, pipeline, model progress, research questions |

### Timeline (10/12/26 – 12/18/26)

| Weeks | Phase | Outcome |
| --- | --- | --- |
| 1–3 | Data and labels | Feelings list, collected reviews, training labels, answer key |
| 4–5 | Train the model | Fine-tuned model, model-vs-LLM numbers, filled feelings table |
| 6–8 | Build the pipeline | Prompt reader, genre filter, matching, combined scoring, results screen |
| 9–10 | Test and present | Blind test, report, final demo |

Every week each of us reads one research paper and adds a summary to the
shared notes, so design choices are grounded in prior work.

### What we presented each week

| Date | Presentation | Headline |
| --- | --- | --- |
| 10/26/26 | Labelling the reviews | 111 hand labels, 3,898 LLM labels, guide v2, data split by film |
| 11/08/26 | Improving our model | 1,000 labels checked, 2 answer-key fixes, score 0.401 → 0.503 |
| 11/15/26 | Building our tables | Feelings and description tables for 2,871 films, in Supabase |
| 11/22/26 | Limits and next steps | What holds the model back (rare feelings, long reviews), four papers to build on, goal of ~0.75 |
| Latest | Bigger models | 28 → 21 feelings, 150 aimed hand labels, `roberta-large`: 0.489 → 0.637 |

### Our research questions

1. **Find feelings in text.** Can we reliably find emotions in the way people
   write?
2. **Build a film's profile.** Can we combine many different opinions into one
   emotional profile of a film?
3. **Match it to a person.** Can we use that profile to recommend films that
   fit what someone wants to feel?

Questions 2 and 3 are what make SceneHawk more than a text classifier.

### Still to decide

- What score counts as good enough for our model
- Whether our model or a general LLM labels every review

### If time allows

- Scene search from subtitles: find a film by a moment in it
- An ending-feeling score, so "sad but ends hopeful" can be matched
- A "did it feel how you wanted?" button that saves feedback

## Tech stack

| Layer | Tools |
| --- | --- |
| Website | Next.js, React, TypeScript, Tailwind CSS — hosted on Vercel |
| Chat backend | Supabase (Postgres function `match_films()`), called from the Next.js API route |
| Story matching | Postgres full-text search and TF-IDF keywords in Supabase (the prototype search page can use OpenAI embeddings if a key is set) |
| Feelings model | Hugging Face Transformers, trained in Google Colab |
| Film data | TMDB (titles, genres, descriptions, ratings) |

## Repo layout

```
web/                    The website (Next.js), deployed to Vercel
  src/app/              Pages and API routes (search, chat, film, catalog, collections, about)
  src/components/       UI components
  src/lib/              Search pipelines, retrieval, feelings search, data access
  data/films/           Small hand-analyzed film set used by the search page
  eval/, scripts/       Test queries and the evaluation runner for the search page
chatbot/                The feelings model and its data (Python, Colab)
  scripts/              Data pipeline: films, reviews, labels, training data, scoring
  notebooks/            Colab notebooks: LLM labelling, fine-tuning, feelings table
  eval/                 Scoring, predictions and results for the feelings model
  data/                 Film data and labels
  db/                   Supabase schema and migrations
docs/                   Logo and other project files
DEPLOY.md               Deployment guide (Vercel + Supabase)
```

## Running it locally

### Website

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

The website runs without any API keys.

### Data pipeline

Requires Python 3.10+. These scripts build the review corpus; they are run
once, not served:

```bash
cd chatbot
pip install -r requirements.txt
cp .env.example .env               # then add TMDB_API_KEY
python scripts/01_count_reviews.py   # reviews per film, from the aclImdb index
python scripts/02_build_starter.py   # look up each film on TMDB by IMDb ID
python scripts/03_extract_reviews.py # clean the review text
```

`TMDB_API_KEY` is the only key needed. Never commit `.env` files.
See [chatbot/scripts/README.md](chatbot/scripts/README.md) for what each
script reads and writes.

The `/chat` page answers from the feelings and description tables in
Supabase. Until those are filled and `SUPABASE_URL` / `SUPABASE_ANON_KEY`
are set, it says it isn't connected.

### Deployment

Only the website is deployed, to Vercel. There is no separate chat server:
the website's `/api/chat` route calls `match_films()` in Supabase, and the
feelings model runs offline in Colab to fill the feelings table. Full steps
are in [DEPLOY.md](DEPLOY.md).
