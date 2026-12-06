import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how SceneHawk handles search prompts, chat messages, technical information, and third-party services.",
};

const sections = [
  {
    title: "1. About this policy",
    paragraphs: [
      "SceneHawk is a film-discovery research project developed as part of a Hunter College CSCI 49900 project. It explores how machine-learning models can match films to the moods, feelings, and experiences people describe.",
      "This policy explains what information may be processed when you use the website, why it is processed, and what limitations apply. SceneHawk is a research prototype, not a commercial subscription service.",
    ],
  },
  {
    title: "2. Information you provide",
    paragraphs: [
      "When you use the Search feature, the text you enter is sent to the website's search endpoint so that the application can interpret your request and find matching films.",
      "When you use the Chat feature, the message you submit is sent to the website's chat endpoint. The server uses the message to request film recommendations from the project's film-search system, which accesses the project's film data through its configured database service.",
      "Please do not include passwords, financial information, government identification numbers, private contact details, or other sensitive personal information in search prompts or chat messages. The service does not need this information to recommend films.",
    ],
  },
  {
    title: "3. Conversation and search history",
    paragraphs: [
      "The current Chat interface keeps the visible conversation in the page's application state while the page is open. The frontend code does not currently provide user accounts, personal profiles, or a feature for saving chat history to an account.",
      "This does not mean that information is never processed or logged. The website's hosting provider, database provider, or other infrastructure providers may process technical request information as part of operating, securing, and maintaining the service. Their own retention practices and policies may apply.",
      "We do not make a blanket promise that submitted prompts are immediately or permanently deleted from every system involved in delivering the website.",
    ],
  },
  {
    title: "4. Technical information",
    paragraphs: [
      "Like most websites, the infrastructure used to host SceneHawk may process technical information associated with requests. Depending on the hosting configuration, this may include IP address, browser type, device information, request time, error details, and security logs.",
      "The project does not currently describe or guarantee a particular analytics setup or retention period. If analytics, cookies, or additional tracking technologies are introduced, this policy should be updated to explain them before the change is published.",
    ],
  },
  {
    title: "5. How information is used",
    paragraphs: [
      "Information submitted through Search and Chat is used to interpret film requests, retrieve relevant film records, generate recommendation results, and return those results to the browser.",
      "Technical information may be used by infrastructure providers to deliver the website, diagnose errors, prevent abuse, protect the service, and maintain reliability.",
      "SceneHawk is not designed to use search prompts to make decisions about a person's eligibility for employment, credit, insurance, education, housing, or other important services.",
    ],
  },
  {
    title: "6. Service providers and third-party services",
    paragraphs: [
      "SceneHawk relies on third-party infrastructure to operate. The current chat endpoint uses the project's configured Supabase database connection to retrieve film recommendations. The website may also be deployed through a hosting provider.",
      "These providers process information according to their own services, terms, and privacy documentation. Their processing may take place on systems outside the project team's direct control.",
      "The film information and review datasets used by the research project also originate from external sources. Those sources provide film-related data for the recommendation system; they should not be confused with services that receive your personal search or chat information.",
    ],
  },
  {
    title: "7. Cookies and local storage",
    paragraphs: [
      "The current chat interface stores the visible conversation in temporary page state rather than intentionally saving it to a persistent user profile in the browser. This state normally disappears when the page is reloaded or closed.",
      "The website's framework, hosting provider, or other integrated services may use cookies or similar technologies for essential operation, security, or service delivery. The exact behavior depends on the deployed configuration.",
      "If the project adds analytics, advertising, account features, or non-essential cookies in the future, the policy and any required consent mechanisms should be updated accordingly.",
    ],
  },
  {
    title: "8. Data retention",
    paragraphs: [
      "SceneHawk does not currently offer a user-facing account or chat-history feature with a published retention schedule.",
      "Information processed by hosting, database, or infrastructure providers may be retained under those providers' operational, security, and backup practices. The project team should confirm the applicable provider settings before making specific retention promises.",
    ],
  },
  {
    title: "9. Children's privacy",
    paragraphs: [
      "SceneHawk is a general film-discovery research prototype and is not specifically designed to collect personal information from children. Users should not submit personal or sensitive information through the search or chat features.",
      "If you believe a child has submitted personal information to the service, contact the project maintainers through the repository so the concern can be reviewed.",
    ],
  },
  {
    title: "10. Security",
    paragraphs: [
      "The project uses third-party infrastructure to host and operate its services. Reasonable technical and organizational safeguards should be maintained as part of deployment and database configuration.",
      "No website or internet transmission can be guaranteed to be completely secure. Users should avoid submitting information that is private, confidential, or unnecessary for film discovery.",
    ],
  },
  {
    title: "11. Your choices",
    paragraphs: [
      "You can choose not to use Search or Chat, and you should avoid including personal information in prompts. Because the current prototype does not provide user accounts, it does not currently offer an account dashboard for reviewing or deleting a personal search history.",
      "For questions or privacy concerns, contact the project maintainers through the project's public GitHub repository.",
    ],
  },
  {
    title: "12. Changes to this policy",
    paragraphs: [
      "This policy may be revised as the project changes. For example, adding accounts, analytics, new AI providers, persistent conversation storage, or additional integrations would require the policy to be reviewed and updated.",
      "The date shown below identifies the latest editorial update to this page. It does not mean that every underlying service provider has changed its own policies on that date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
      <header className="max-w-3xl border-b border-line pb-10">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Legal information
        </p>

        <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          Privacy <span className="text-accent">Policy</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted">
          A clear explanation of how information is handled when you explore
          films through SceneHawk.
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
          <nav aria-label="Privacy policy sections" className="space-y-2">
            {sections.map((section, index) => (
              <a
                key={section.title}
                href={`#privacy-${index + 1}`}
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
              Please read before using the service
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              SceneHawk is a student research prototype. Do not submit
              sensitive personal information. This policy describes the
              application's current visible behavior and should be reviewed
              against the final hosting, database, and deployment
              configuration before public release.
            </p>
          </div>

          <div className="space-y-11">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`privacy-${index + 1}`}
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
              For more information about the project, visit the{" "}
              <Link
                href="/about"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                About page
              </Link>
              {" "}or review the{" "}
              <Link
                href="/terms"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                Terms of Use
              </Link>
              .
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}