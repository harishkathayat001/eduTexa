import Link from "next/link";

const posts = [
  {
    tag: "Education",
    title: "Why choose a secure online exam platform?",
    href: "#",
  },
  {
    tag: "Government",
    title: "LAN-based exams for public service recruitment",
    href: "#",
  },
  {
    tag: "Corporate",
    title: "Skill assessments for smarter employee training",
    href: "#",
  },
  {
    tag: "Technology",
    title: "AI proctoring and exam integrity at scale",
    href: "#",
  },
];

export function BlogPreview() {
  return (
    <section id="blog" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Insights &amp; blog
            </h2>
            <p className="mt-2 text-lg text-slate-600">
              Updates on exam management and industry trends.
            </p>
          </div>
          <Link
            href="#"
            className="text-sm font-semibold text-[var(--brand-blue)] transition hover:text-[var(--brand-orange)] hover:underline"
          >
            View all posts →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-sky-200 hover:shadow-md"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-orange)]">
                {p.tag}
              </span>
              <h3 className="mt-3 flex-1 text-lg font-semibold text-slate-900 transition group-hover:text-[var(--brand-blue)]">
                <Link href={p.href}>{p.title}</Link>
              </h3>
              <Link
                href={p.href}
                className="mt-4 text-sm font-semibold text-[var(--brand-blue)] transition group-hover:text-[var(--brand-orange)]"
              >
                Learn more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
