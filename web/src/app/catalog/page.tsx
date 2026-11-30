import { Card, Container, Em, PageHeader, Tag } from "@/components/ui";
import { getFilmRepository } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = { title: "Analysis Index" };

// The research prototype's corpus: 29 films analysed by hand, each with five
// short essays and structured attributes. The main search (/search, /chat)
// covers the full 2,871 films through the feelings table instead.
export default async function CatalogPage() {
  const films = await getFilmRepository().listFilms();

  return (
    <Container className="pb-24">
      <PageHeader
        title={
          <>
            Film analysis <Em>index</Em>
          </>
        }
        lead={`The ${films.length} films we analysed by hand for our research prototype, each written up for themes, atmosphere, narrative, visual language and characters. The set is small on purpose, so each entry can go deep. The main search covers 2,871 films.`}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((f) => (
          <Card key={f.id} href={`/film/${f.id}`} className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent">
                {f.metadata.title}
              </p>
              <span className="shrink-0 pt-1 text-xs tabular-nums text-fg-faint">
                {f.metadata.year}
              </span>
            </div>
            <p className="mt-1 text-xs text-fg-subtle">{f.metadata.director}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {f.atmosphere.slice(0, 3).map((a) => (
                <Tag key={a}>{a}</Tag>
              ))}
            </div>
            <p className="mt-auto pt-4 text-xs capitalize text-fg-faint">
              {f.metadata.popularity} · {f.narrative.pacing}
            </p>
          </Card>
        ))}
      </div>
    </Container>
  );
}
