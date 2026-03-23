import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Headphones,
  LayoutDashboard,
  Lock,
  MonitorPlay,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Newsletter } from "@/components/sections/Newsletter";
import { ContactStrip } from "@/components/sections/ContactStrip";

export const metadata: Metadata = {
  title: "Government Exam Management | EduTexa",
  description:
    "Secure government exam delivery, monitoring, result processing, and dedicated support — from registration to results.",
};

const heroImage =
  "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1920&q=80&auto=format&fit=crop";

const pillars = [
  {
    n: "01",
    title: "Secure exam delivery",
    icon: Lock,
    body:
      "Security is paramount for public-sector assessments. We use strong encryption and authentication so delivery stays tamper-resistant. Controls reduce unauthorized access and help maintain a fair, transparent environment for every candidate.",
  },
  {
    n: "02",
    title: "Comprehensive monitoring tools",
    icon: MonitorPlay,
    body:
      "Real-time oversight matters when stakes are high. Administrators get live-capable monitoring workflows — including session visibility, recordings where policy allows, and activity signals — so teams can spot anomalies early and respond quickly.",
  },
  {
    n: "03",
    title: "User-friendly interface",
    icon: LayoutDashboard,
    body:
      "Candidates should focus on the test, not the software. Administrators need fast operations. Our flows emphasize clarity for registration, scheduling, and exam-day execution, with reporting that stays easy to access and act on.",
  },
  {
    n: "04",
    title: "Reliable result processing",
    icon: ShieldCheck,
    body:
      "Accuracy and speed both matter at scale. Automated checks and structured evaluation pipelines reduce manual error, handle large volumes, and support timely scorecards and aggregate reporting for audit-ready outcomes.",
  },
  {
    n: "05",
    title: "Customized solutions",
    icon: Settings2,
    body:
      "Every examination body has different policies, integrations, and operational realities. We align workflows, integrations, and feature sets to your constraints — from existing identity stacks to bespoke reporting and centre operations.",
  },
  {
    n: "06",
    title: "Dedicated support",
    icon: Headphones,
    body:
      "High-stakes exams do not pause for business hours. Our team supports technical and operational questions across planning, rehearsal, exam day, and post-exam processing so your teams are never stuck at the worst moment.",
  },
];

export default function GovernmentExamsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900">
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt=""
              fill
              className="object-cover opacity-40"
              sizes="100vw"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/40" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <nav
              className="flex flex-wrap items-center gap-2 text-sm text-slate-300"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-4 w-4 shrink-0 opacity-70" />
              <span className="text-slate-400">Services</span>
              <ChevronRight className="h-4 w-4 shrink-0 opacity-70" />
              <span className="font-medium text-white">
                Government exam management
              </span>
            </nav>
            <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Government exam management
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
              End-to-end support for recruitment, certification, and licensing
              programmes — built for integrity, compliance, and operational
              reliability at scale.
            </p>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Comprehensive government exam solutions
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              At EduTexa, we help public-sector bodies run examinations with
              precision — from registration through delivery, monitoring,
              evaluation, and results. The platform is designed around the
              requirements of government programmes: strong security controls,
              transparent processes, and dependable execution across centres
              and channels.
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-orange)]">
                What we deliver
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built for public-sector examination lifecycles
              </h2>
            </div>
            <div className="mt-14 space-y-10">
              {pillars.map((p) => (
                <article
                  key={p.n}
                  id={`section-${p.n}`}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-start">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-orange)] text-sm font-bold text-white">
                        {p.n}
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                        <p.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {p.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-slate-600">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
