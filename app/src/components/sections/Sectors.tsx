import Link from "next/link";
import { GraduationCap, Landmark, Briefcase } from "lucide-react";

const sectors = [
  {
    id: "education",
    title: "Education",
    subtitle: "School / college / university",
    icon: GraduationCap,
    points: [
      "End-to-end examination workflow",
      "Registration & scheduling",
      "Secure online & offline exams",
      "AI-assisted proctoring & integrity",
      "Centralised results & analytics",
    ],
  },
  {
    id: "government",
    title: "Government & public sector",
    subtitle: "Skill, entrance & recruitment",
    href: "/government-exams" as const,
    icon: Landmark,
    points: [
      "High-security exam infrastructure",
      "Large-scale, multi-city execution",
      "Controlled candidate authentication",
      "Transparent result processing",
      "Full audit trails & compliance logs",
    ],
  },
  {
    id: "enterprises",
    title: "Corporate & enterprises",
    subtitle: "Hiring / learning / certification",
    icon: Briefcase,
    points: [
      "Skill-based hiring assessments",
      "Online interviews & evaluations",
      "Internal certification testing",
      "Compliance & training exams",
      "Performance insights & ROI analytics",
    ],
  },
];

export function Sectors() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tailored solutions for every sector
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Custom-built assessment solutions for education, government, and
            enterprises — designed to scale securely.
          </p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {sectors.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-24 flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="text-sm text-slate-500">{s.subtitle}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-600">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {"href" in s && s.href ? (
                <Link
                  href={s.href}
                  className="mt-8 inline-block text-sm font-semibold text-[var(--brand-blue)] transition hover:text-[var(--brand-orange)] hover:underline"
                >
                  View solution detail →
                </Link>
              ) : (
                <p className="mt-8 text-sm font-semibold text-[var(--brand-blue)]">
                  View solution detail →
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
