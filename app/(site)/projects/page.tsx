const projects = [
  {
    title: "Workout Tracker",
    summary:
      "Backend-focused workout tracking API with Mongo persistence and aggregation.",
    highlights: [
      "Express routing + REST patterns",
      "Mongo schema design for workouts/exercises",
      "Aggregation for summaries and totals",
    ],
    tags: ["Node", "Express", "MongoDB", "REST"],
    github: "https://github.com/bvanburenwx/workout-tracker",
    image: "/projects/workout-tracker.png",
    status: "Featured",
  },
  {
    title: "Redux Store",
    summary:
      "Full-stack e-commerce with auth, centralized state, and payments integration.",
    highlights: [
      "Redux data flow + predictable state",
      "Auth + backend integration",
      "Stripe payments pipeline",
    ],
    tags: ["React", "Node", "MongoDB", "Stripe"],
    github: "https://github.com/bvanburenwx/Redux-Store",
    image: "/projects/redux-store.png",
    status: "In progress",
  },
  {
    title: "MERN Book Search",
    summary:
      "GraphQL re-architecture with Apollo Server: schema + resolver-driven querying.",
    highlights: [
      "GraphQL schema design",
      "Resolvers + data relationships",
      "Apollo Server integration",
    ],
    tags: ["GraphQL", "Apollo", "MongoDB", "Express"],
    github: "https://github.com/bvanburenwx/MERN-Book-Search-Engine",
    image: "/projects/mern-book-search.png",
    status: "In progress",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-14">
      {/* Header */}
      <section className="space-y-4">
        <p className="text-sm text-neutral-600 flex items-center gap-3">
          Selected work
          <span className="h-[2px] w-10 bg-[rgb(var(--accent))] opacity-80" />
        </p>

        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-neutral-950">
          Projects
        </h1>

        <p className="max-w-2xl text-neutral-700 leading-relaxed">
          A small set of builds that show how I design routes, model data, and
          keep application logic predictable. Demos are being refreshed; repos
          are live.
        </p>
      </section>

      {/* List */}
      <section className="space-y-10">
        {projects.map((p) => (
          <article
            key={p.title}
            className="border border-neutral-300 bg-white/60 p-6 md:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Image */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden border border-neutral-300 bg-white">
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    className="w-full h-auto block"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-medium text-neutral-950">
                        {p.title}
                      </h2>
                      <span className="text-xs border border-neutral-300 bg-white/70 px-2 py-1 text-neutral-700">
                        {p.status}
                      </span>
                    </div>

                    <p className="text-neutral-700">{p.summary}</p>
                  </div>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-neutral-800 hover:text-[rgb(var(--accent))] hover:underline whitespace-nowrap"
                  >
                    GitHub →
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                    Highlights
                  </p>
                  <ul className="space-y-2 text-sm text-neutral-800">
                    {p.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs border border-neutral-300 bg-white/60 px-2 py-1 text-neutral-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}