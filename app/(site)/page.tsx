import Link from "next/link";
import Image from "next/image";

const featured = [
  {
    title: "Redux Store",
    blurb:
      "Built a full-stack e-commerce platform with user authentication, centralized state management using Redux, and Stripe payment processing. Focused on predictable data flow and backend integration over UI polish.",
    tags: ["React", "Node", "MongoDB", "Stripe"],
    github: "https://github.com/bvanburenwx/Redux-Store",
    image: "/projects/redux-store.png",
  },
  {
    title: "MERN Book Search",
    blurb:
      "Re-architected a REST-based app into a GraphQL API using Apollo Server. Designed schema relationships and handled resolver logic to improve data querying efficiency.",
    tags: ["GraphQL", "Apollo", "MongoDB", "Express"],
    github: "https://github.com/bvanburenwx/MERN-Book-Search-Engine",
    image: "/projects/mern-book-search.png",
  },
  {
    title: "Workout Tracker",
    blurb:
      "Designed a workout tracking API with persistent MongoDB storage and dynamic route handling. Emphasis on backend structure, routing logic, and data aggregation.",
    tags: ["Express", "MongoDB", "Node", "REST"],
    github: "https://github.com/bvanburenwx/workout-tracker",
    image: "/projects/workout-tracker.png",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20">
      {/* HERO */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <p className="text-sm text-neutral-600 flex items-center gap-3">
              Software • systems • clean logic
              <span className="h-[2px] w-10 bg-[rgb(var(--accent))] opacity-80" />
            </p>

            <p className="text-sm text-neutral-600">
              Backend-leaning full-stack • APIs, data modeling, predictable
              state
            </p>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] tracking-tight text-neutral-950">
            Bold,
            <br />
            clean web apps—
            <span className="block text-[rgb(var(--accent))]">
              Built with precision.
            </span>
          </h1>

          <p className="max-w-2xl text-lg text-neutral-700 leading-relaxed">
            I’m most comfortable in the backend—designing APIs, modeling data,
            and keeping application logic predictable. I’m returning to dev work
            with a modern Next.js stack, and building a portfolio that shows how
            I think, not just what I can style.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/projects"
              className="rounded-none bg-neutral-950 text-white px-6 py-3 text-sm font-medium hover:opacity-90"
            >
              View Projects
            </Link>
            <Link
              href="/resume"
              className="rounded-none border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 hover:border-neutral-400"
            >
              Resume
            </Link>
            <a
              href="https://github.com/bvanburenwx"
              target="_blank"
              rel="noreferrer"
              className="rounded-none border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 hover:border-neutral-400"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* RIGHT “EDITORIAL CARD” */}
        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-6">
          {/* Big headshot */}
          <div className="relative overflow-hidden border border-neutral-300 bg-white shadow-sm">
            <Image
              src="/headshot.png"
              alt="Cody Van Buren"
              width={800}
              height={1000}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Name + location */}
          <div>
            <p className="text-sm font-medium text-neutral-950">
              Cody Van Buren
            </p>
            <p className="text-sm text-neutral-600">Raleigh–Durham, NC</p>
          </div>

          {/* Snapshot card */}
          <div className="border border-neutral-300 bg-white/60 p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-neutral-500">
                  Snapshot
                </p>
                <span className="text-xs border border-neutral-300 bg-white/70 px-2 py-1 text-neutral-700">
                  Open to roles
                </span>
              </div>

              <div className="grid gap-5">
                <div className="grid grid-cols-3 gap-3">
                  <p className="col-span-1 text-xs uppercase tracking-widest text-neutral-500">
                    Focus
                  </p>
                  <p className="col-span-2 text-sm text-neutral-900">
                    Backend-leaning full-stack
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <p className="col-span-1 text-xs uppercase tracking-widest text-neutral-500">
                    Core
                  </p>
                  <p className="col-span-2 text-sm text-neutral-900">
                    Node • Express • Mongo/Postgres • GraphQL • Next.js
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <p className="col-span-1 text-xs uppercase tracking-widest text-neutral-500">
                    I care
                  </p>
                  <p className="col-span-2 text-sm text-neutral-900">
                    Clarity, reliability, and clean data contracts
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-300 pt-4">
                <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                  Links
                </p>
                <div className="flex gap-4 text-sm">
                  <a
                    className="text-neutral-800 hover:text-[rgb(var(--accent))] hover:underline"
                    href="https://github.com/bvanburenwx"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub →
                  </a>
                  <Link
                    className="text-neutral-800 hover:text-[rgb(var(--accent))] hover:underline"
                    href="/contact"
                  >
                    Contact →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF STRIP */}
      <section className="border-y border-neutral-300 py-10">
        <div className="grid gap-6 md:grid-cols-4">
          <Proof title="Strength" value="Product-minded dev" />
          <Proof title="Experience" value="React + MERN apps" />
          <Proof title="Comfortable with" value="Auth • APIs • DB" />
          <Proof title="Currently" value="Building in Next.js" />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="space-y-8">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-neutral-950">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="text-sm text-neutral-700 hover:text-[rgb(var(--accent))]"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((p) => (
            <article
              key={p.title}
              className="group border border-neutral-300 bg-white/50 p-6 hover:border-neutral-400 transition"
            >
              <div className="mb-5 overflow-hidden border border-neutral-300 bg-white">
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  className="w-full h-auto block transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-start justify-between gap-6">
                <h3 className="text-xl font-medium text-neutral-950">
                  {p.title}
                </h3>
                <span className="text-neutral-500 group-hover:text-[rgb(var(--accent))] transition">
                  ↗
                </span>
              </div>

              <p className="text-neutral-700 text-sm mt-2">{p.blurb}</p>

              {p.title === "Workout Tracker" && (
                <div className="mt-6 space-y-4 border-t border-neutral-300 pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
                      What I Built
                    </p>
                    <ul className="space-y-2 text-sm text-neutral-800">
                      <li>• RESTful API with Express route handling</li>
                      <li>
                        • MongoDB schema design for workout + exercise
                        relationships
                      </li>
                      <li>• Data aggregation for workout summaries</li>
                      <li>
                        • Persistent storage with structured query patterns
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
                      What I Focused On
                    </p>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
                        Architecture Snapshot
                      </p>
                      <p className="text-sm text-neutral-700">
                        Client → Express routes → Mongo models → Aggregated
                        response layer
                      </p>
                    </div>
                    <p className="text-sm text-neutral-700">
                      Designing clean routes, predictable data flow, and a
                      backend structure that could scale as features expand.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs border border-neutral-300 bg-white/60 px-2 py-1 text-neutral-800"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm mt-6 items-center">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-800 hover:text-[rgb(var(--accent))] hover:underline"
                >
                  GitHub →
                </a>
                <span className="text-neutral-500">(Live demo soon)</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Proof({ title, value }: { title: string; value: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-widest text-neutral-500">
        {title}
      </p>
      <p className="text-neutral-900">{value}</p>
    </div>
  );
}
