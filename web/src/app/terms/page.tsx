import Link from "next/link";

export const metadata = {
  title: "Terms of Use",
  description:
    "Read the terms and limitations that apply when using SceneHawk, a film-discovery research prototype.",
};

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "Welcome to SceneHawk. These Terms of Use describe the basic conditions for accessing and using the SceneHawk website and its film-discovery features.",
      "SceneHawk is an academic research and software project developed in connection with CSCI 49900 at Hunter College. It is provided as a prototype for exploring film discovery through audience sentiment, machine learning, and natural-language search.",
      "By accessing or using the website, you agree to use it responsibly and to follow these terms. If you do not agree with them, please do not use the service.",
    ],
  },
  {
    title: "2. The service",
    paragraphs: [
      "SceneHawk allows visitors to search for films using descriptions of mood, tone, genre, story elements, and emotional experience. Its recommendation system uses film information, audience-review data, and machine-learning models developed or configured for the research project.",
      "The website may include search, chat-based recommendations, a film catalog, collections, film detail pages, and explanatory research material. Features may change as the project is developed, evaluated, or demonstrated.",
      "SceneHawk is a research prototype. It is not a professional review service, a film distributor, a streaming platform, or an official source of film certification or content guidance.",
    ],
  },
  {
    title: "3. Eligibility and responsible use",
    paragraphs: [
      "You agree to use SceneHawk only for lawful purposes and in a way that does not interfere with the website, its infrastructure, or other visitors.",
      "You must not attempt to gain unauthorized access to the website, its databases, deployment environment, source-code secrets, or connected services.",
      "You must not use the service to distribute malicious code, overload the application, probe for vulnerabilities without authorization, scrape the service in a way that disrupts its operation, or interfere with another person's use of the website.",
      "You must not use the service to submit unlawful material or information that you do not have the right to share. Do not submit passwords, financial details, government identification numbers, or other sensitive personal information in search prompts or chat messages.",
    ],
  },
  {
    title: "4. AI-generated recommendations",
    paragraphs: [
      "SceneHawk uses machine-learning systems to interpret requests and rank films. These systems can misunderstand language, miss context, produce incomplete matches, or assign inaccurate emotional scores.",
      "A match score is an estimate of how closely a film's available data corresponds to a request. It is not a measure of the film's quality, popularity, critical reputation, or suitability for a particular person.",
      "A film's emotional profile is derived from a dataset of audience reviews. Reviews represent individual opinions and may not reflect the experience of every viewer. A model-generated score should be treated as an analytical signal, not an objective fact.",
      "Recommendations are provided for discovery and exploration. You should independently check film descriptions, ratings, age classifications, content warnings, availability, and other details before deciding to watch a film.",
    ],
  },
  {
    title: "5. Accuracy and availability of information",
    paragraphs: [
      "Film titles, release years, genres, descriptions, review excerpts, and other information may originate from external datasets or third-party sources. The project team does not guarantee that every record is complete, current, or error-free.",
      "Film availability, streaming providers, prices, release information, and ratings may change. SceneHawk does not guarantee that a film is currently available on any particular platform.",
      "The website and its features may be unavailable, interrupted, modified, or discontinued without notice, including during maintenance, research updates, or changes to third-party services.",
    ],
  },
  {
    title: "6. Intellectual property",
    paragraphs: [
      "The SceneHawk name, original project materials, original interface elements, original written explanations, and project-specific code may be protected by intellectual-property laws. Ownership and permitted use depend on the authorship, applicable agreements, and any licenses covering the relevant material.",
      "Nothing in these terms transfers ownership of the project or grants permission to reproduce, redistribute, sell, or commercially exploit project materials beyond what applicable law or an express license allows.",
      "The website may include third-party film data, review material, software libraries, research methods, model components, trademarks, and other content. Those materials remain subject to the rights and licenses of their respective owners.",
      "You are responsible for respecting the rights attached to third-party material. The presence of material on SceneHawk does not mean that it is free to reuse.",
    ],
  },
  {
    title: "7. Datasets, research, and attribution",
    paragraphs: [
      "The research project uses external film-related datasets and review sources, including material associated with the Large Movie Review Dataset and TMDB. Their respective terms, licenses, attribution requirements, and usage restrictions continue to apply.",
      "SceneHawk is not affiliated with, endorsed by, or an official product of IMDb, TMDB, or any film studio, distributor, streaming service, or review platform unless a specific written statement says otherwise.",
      "If you reuse research findings, screenshots, code, or other project materials, you should identify the source and check the relevant license and third-party rights first.",
    ],
  },
  {
    title: "8. Third-party services and links",
    paragraphs: [
      "SceneHawk may rely on external providers for hosting, database access, software infrastructure, and other technical services. Those providers operate under their own terms and policies.",
      "The website may link to external websites or resources. These links are provided for convenience and do not mean that SceneHawk endorses or controls the external service.",
      "SceneHawk is not responsible for the content, availability, security, or privacy practices of websites and services operated by third parties.",
    ],
  },
  {
    title: "9. Privacy",
    paragraphs: [
      "Your use of the website is also subject to the SceneHawk Privacy Policy, which explains how search prompts, chat messages, and technical information may be processed.",
      "Please review the Privacy Policy before submitting information through the website. The current prototype does not provide a user account or a personal chat-history dashboard.",
    ],
  },
  {
    title: "10. Feedback and suggestions",
    paragraphs: [
      "If you send feedback, bug reports, or suggestions about SceneHawk, please do not include confidential or sensitive information.",
      "You grant the project maintainers permission to review and use feedback to evaluate and improve the research prototype, without an obligation to implement a suggestion or provide compensation. This does not transfer ownership of intellectual property that you already own.",
    ],
  },
  {
    title: "11. Disclaimer of warranties",
    paragraphs: [
      "SceneHawk is provided on an experimental, research-prototype basis and is made available as is and as available, to the extent permitted by applicable law.",
      "The project team does not warrant that the website will be uninterrupted, error-free, secure, accurate, or suitable for every purpose. No guarantee is made that a recommendation will match a visitor's expectations or preferences.",
      "Nothing in these terms excludes a warranty or consumer right that cannot legally be excluded under applicable law.",
    ],
  },
  {
    title: "12. Limitation of liability",
    paragraphs: [
      "To the extent permitted by applicable law, the project team will not be responsible for indirect, incidental, special, consequential, or punitive losses arising from the use of, or inability to use, the research prototype.",
      "This includes losses resulting from inaccurate recommendations, incomplete film information, interruptions, third-party service failures, or reliance on information displayed by the website.",
      "Nothing in these terms limits liability where such a limitation is prohibited by applicable law. This section should be reviewed for the jurisdiction and circumstances in which the website is operated.",
    ],
  },
  {
    title: "13. Changes to the website or these terms",
    paragraphs: [
      "The project may add, remove, or modify features as development and research continue. The team may also revise these terms to reflect changes to the website, its infrastructure, or applicable requirements.",
      "The latest version will be published on this page with an updated revision date. Continued use after revised terms are published may be subject to the updated terms to the extent permitted by applicable law.",
    ],
  },
  {
    title: "14. Governing law",
    paragraphs: [
      "These terms should be reviewed and completed with the appropriate governing-law and jurisdiction provisions before SceneHawk is offered as a public service. The applicable rules may depend on the people or organization operating the website and the locations in which it is made available.",
      "Nothing in this section is intended to remove rights that a visitor may have under mandatory consumer-protection laws.",
    ],
  },
  {
    title: "15. Contact and project information",
    paragraphs: [
      "For questions about these terms, the project, or a potential issue with website content, contact the project maintainers through the SceneHawk GitHub repository.",
      "SceneHawk is an academic research prototype associated with CSCI 49900 at Hunter College. The project should not be interpreted as an official Hunter College service or institutional statement.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
      <header className="max-w-3xl border-b border-line pb-10">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Legal information
        </p>

        <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          Terms of <span className="text-accent">Use</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted">
          The guidelines and limitations that apply when using SceneHawk and
          its film-discovery research tools.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-fg-faint">
          <span>Last updated: December 6, 2026</span>
          <span>Research prototype</span>
        </div>
      </header>

      <div className="grid gap-12 pt-12 md:grid-cols-[190px_minmax(0,1fr)]">
        <aside className="h-fit md:sticky md:top-24">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
            On this page
          </p>
          <nav aria-label="Terms of use sections" className="space-y-2">
            {sections.map((section, index) => (
              <a
                key={section.title}
                href={`#terms-${index + 1}`}
                className="block text-sm text-fg-muted transition-colors hover:text-accent"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <div className="mb-10 rounded-xl border border-warn-line bg-warn-bg p-5">
            <p className="text-sm font-medium text-warn">
              Research prototype notice
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              These terms are a project-use draft, not a substitute for legal
              review. Before public or commercial use, the project operators
              should confirm ownership, third-party licenses, contact details,
              and applicable legal jurisdiction.
            </p>
          </div>

          <div className="space-y-11">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`terms-${index + 1}`}
                className="scroll-mt-28 border-b border-line pb-10 last:border-0"
              >
                <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15px] leading-[1.85] text-fg-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <p className="text-sm leading-relaxed text-fg-muted">
              See also the{" "}
              <Link
                href="/privacy"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                Privacy Policy
              </Link>
              {" "}and{" "}
              <Link
                href="/about"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                About page
              </Link>
              .
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}