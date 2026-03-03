export default function ContactPage() {
  return (
    <div className="space-y-14">
      {/* Header */}
      <section className="space-y-4">
        <p className="text-sm text-neutral-600 flex items-center gap-3">
          Contact
          <span className="h-[2px] w-10 bg-[rgb(var(--accent))] opacity-80" />
        </p>

        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-neutral-950">
          Let’s talk
        </h1>

        <p className="max-w-2xl text-neutral-700 leading-relaxed">
          I’m open to backend-leaning full-stack roles and collaborative teams
          where system thinking matters. The best way to reach me is directly.
        </p>
      </section>

      {/* Contact Card */}
      <section className="border border-neutral-300 bg-white/60 p-8 space-y-6 max-w-2xl">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            Email
          </p>
          <a
            href="mailto:bvanburenwx@gmail.com"
            className="text-neutral-900 hover:text-[rgb(var(--accent))] hover:underline"
          >
            bvanburenwx@gmail.com
          </a>
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            GitHub
          </p>
          <a
            href="https://github.com/bvanburenwx"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-900 hover:text-[rgb(var(--accent))] hover:underline"
          >
            github.com/bvanburenwx
          </a>
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            Location
          </p>
          <p className="text-neutral-900">
            Raleigh-Durham, North Carolina
          </p>
        </div>
      </section>
    </div>
  );
}