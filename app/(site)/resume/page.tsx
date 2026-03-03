export default function ResumePage() {
  return (
    <div className="space-y-14">
      {/* Header */}
      <section className="space-y-4">
        <p className="text-sm text-neutral-600 flex items-center gap-3">
          Resume
          <span className="h-[2px] w-10 bg-[rgb(var(--accent))] opacity-80" />
        </p>

        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-neutral-950">
          Resume & skills
        </h1>

        <p className="max-w-2xl text-neutral-700 leading-relaxed">
          I’m a backend-leaning full-stack developer focused on clean data flow,
          predictable logic, and shipping maintainable systems.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-none bg-neutral-950 text-white px-6 py-3 text-sm font-medium hover:opacity-90"
          >
            View PDF
          </a>

          <a
            href="/resume.pdf"
            download="Cody_Van_Buren_Resume.pdf"
            className="rounded-none border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 hover:border-neutral-400"
          >
            Download
          </a>

          <span className="text-sm text-neutral-600">
            Prefer email? Use the Contact page.
          </span>
        </div>
      </section>

      {/* Content */}
      <section className="grid gap-10 lg:grid-cols-12">
        {/* Left */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl tracking-tight text-neutral-950">
              Summary
            </h2>
            <ul className="space-y-2 text-neutral-800">
              <li>• Backend comfort: APIs, routing, schema/data modeling</li>
              <li>
                • Full-stack ability: React/Next front-ends backed by real
                services
              </li>
              <li>
                • Strong preference for clarity, reliability, and clean
                contracts
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl tracking-tight text-neutral-950">
              Selected work
            </h2>

            <div className="border border-neutral-300 bg-white/60 p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-6">
                <p className="text-neutral-950 font-medium">Workout Tracker</p>
                <p className="text-sm text-neutral-600">
                  Node / Express / Mongo
                </p>
              </div>
              <ul className="space-y-2 text-neutral-800">
                <li>
                  • Designed RESTful routes and persistent storage for
                  workouts/exercises
                </li>
                <li>
                  • Implemented aggregation patterns for summaries and totals
                </li>
                <li>
                  • Structured code for readability and future feature expansion
                </li>
              </ul>
            </div>

            <div className="border border-neutral-300 bg-white/60 p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-6">
                <p className="text-neutral-950 font-medium">MERN Book Search</p>
                <p className="text-sm text-neutral-600">GraphQL / Apollo</p>
              </div>
              <ul className="space-y-2 text-neutral-800">
                <li>• Rebuilt data access via GraphQL schema + resolvers</li>
                <li>• Improved query flexibility compared to REST endpoints</li>
                <li>
                  • Integrated Apollo Server patterns for maintainable API
                  growth
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right */}
        <aside className="lg:col-span-5 border border-neutral-300 bg-white/60 p-6 space-y-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Core stack
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "TypeScript",
                "Next.js",
                "React",
                "Node.js",
                "Express",
                "MongoDB",
                "PostgreSQL",
                "GraphQL",
              ].map((t) => (
                <span
                  key={t}
                  className="text-xs border border-neutral-300 bg-white/70 px-2 py-1 text-neutral-800"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Strengths
            </p>
            <ul className="space-y-2 text-neutral-800">
              <li>• API design + routing</li>
              <li>• Data modeling + persistence</li>
              <li>• Debugging + logic-first problem solving</li>
              <li>• Clear documentation and README refresh</li>
            </ul>
          </div>

          <div className="space-y-2 border-t border-neutral-300 pt-6">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Currently
            </p>
            <p className="text-neutral-800">
              Modernizing older projects (Next.js refresh, stable links,
              deployable demos).
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
