import Link from "next/link";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* subtle emerald wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(900px circle at 20% 10%, rgba(16,185,129,0.12), transparent 55%), radial-gradient(700px circle at 80% 30%, rgba(16,185,129,0.08), transparent 55%)",
        }}
      />

      <header className="relative border-b border-neutral-300">
        <div className="mx-auto max-w-6xl px-6 py-8 flex items-baseline justify-between gap-8">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-neutral-950"
          >
            Cody Van Buren
          </Link>

          <nav className="flex items-center gap-6 text-sm text-neutral-700">
            <Link className="hover:text-[rgb(var(--accent))]" href="/about">
              About
            </Link>
            <Link className="hover:text-[rgb(var(--accent))]" href="/projects">
              Projects
            </Link>
            <Link className="hover:text-[rgb(var(--accent))]" href="/resume">
              Resume
            </Link>
            <Link className="hover:text-[rgb(var(--accent))]" href="/contact">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 py-16">
        {/* “paper” panel */}
        <div className="border border-neutral-300 bg-white/70 backdrop-blur-sm p-8 md:p-12">
          {children}
        </div>
      </main>

      <footer className="relative border-t border-neutral-300">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-neutral-600 flex items-center justify-between gap-6">
          <span>© {new Date().getFullYear()} Cody Van Buren</span>
          <span>Built with Next.js + TypeScript</span>
        </div>
      </footer>
    </div>
  );
}
