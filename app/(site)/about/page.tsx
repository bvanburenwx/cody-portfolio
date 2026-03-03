export default function AboutPage() {
  return (
    <div className="space-y-14">
      {/* Header */}
      <section className="space-y-4">
        <p className="text-sm text-neutral-600 flex items-center gap-3">
          About
          <span className="h-[2px] w-10 bg-[rgb(var(--accent))] opacity-80" />
        </p>

        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-neutral-950">
          How I build
        </h1>

        <p className="max-w-2xl text-neutral-700 leading-relaxed">
          I’m a backend-leaning full-stack developer returning to hands-on coding.
          I’m most in my element when I’m designing routes, modeling data, and
          keeping application logic predictable.
        </p>
      </section>

      {/* Body */}
      <section className="grid gap-10 lg:grid-cols-12">
        {/* Main narrative */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl tracking-tight text-neutral-950">
              What I’m leaning into
            </h2>
            <p className="text-neutral-700 leading-relaxed">
              I like work where the problem is more than “make it look nice” —
              where you have to reason about state, data flow, and edge cases.
              My goal is to build software that stays understandable as it grows.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl tracking-tight text-neutral-950">
              What you can expect working with me
            </h2>
            <ul className="space-y-2 text-neutral-800">
              <li>• Clear communication and practical tradeoffs</li>
              <li>• Consistent patterns (routing, validation, data modeling)</li>
              <li>• A bias toward shipping, then iterating with feedback</li>
              <li>• Code that’s readable by someone who didn’t write it</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl tracking-tight text-neutral-950">
              What I’m building right now
            </h2>
            <p className="text-neutral-700 leading-relaxed">
              This portfolio is intentionally built in Next.js + TypeScript so I
              can showcase modern structure while I refresh older projects (better
              README’s, stable links, and deployable demos).
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-5 border border-neutral-300 bg-white/60 p-6 space-y-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Focus areas
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "API design",
                "Data modeling",
                "Auth flows",
                "State management",
                "GraphQL / REST",
                "Testing basics",
                "Deployment refresh",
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
              Tools I reach for
            </p>
            <p className="text-neutral-800">
              Node, Express, MongoDB/Postgres, GraphQL (Apollo), React/Next.js,
              TypeScript.
            </p>
          </div>

          <div className="space-y-2 border-t border-neutral-300 pt-6">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Open to
            </p>
            <p className="text-neutral-800">
              Backend-leaning full-stack and front-end roles where system
              thinking matters.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}