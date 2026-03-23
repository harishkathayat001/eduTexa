import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  GraduationCap,
  Landmark,
  Briefcase,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Newsletter } from "@/components/sections/Newsletter";
import { ContactStrip } from "@/components/sections/ContactStrip";

export const metadata: Metadata = {
  title: "Our Services | EduTexa",
  description:
    "Expert assessment solutions for schools and institutions — private exams, training & certifications, government programmes, and workforce management.",
};

const heroImage =
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80&auto=format&fit=crop";

const services = [
  {
    id: "private-exams",
    n: "01",
    title: "Private exams management",
    icon: Briefcase,
    body:
      "End-to-end exam management for private institutions and organisations. We tailor registration, scheduling, secure delivery, and results to your policies — so you can run assessments with confidence and clarity.",
    href: "/#capabilities",
    cta: "Know more",
  },
  {
    id: "government-exams",
    n: "02",
    title: "Government exams management",
    icon: Landmark,
    body:
      "A full suite for public-sector bodies: precision, efficiency, and security across registration, delivery, monitoring, evaluation, and result processing — aligned with compliance and audit expectations.",
    href: "/government-exams",
    cta: "Know more",
  },
  {
    id: "training-cert",
    n: "03",
    title: "Training & certifications",
    icon: GraduationCap,
    body:
      "Structured training and certification programmes to upskill teams and learners. From course design to assessments and credentials, we help you deliver measurable outcomes and industry-recognised pathways.",
    href: "/#evaluation",
    cta: "Know more",
  },
  {
    id: "workforce",
    n: "04",
    title: "Workforce management",
    icon: Users,
    body:
      "Skilled manpower and coordination across centres and exam days. We support planning, deployment, supervision, and on-ground execution so assessments run smoothly at every location.",
    href: "/#contact",
    cta: "Know more",
  },
];

export default function OurServicesPage() {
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
              className="object-cover opacity-35"
              sizes="100vw"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/88 to-slate-900/45" />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <nav
              className="flex flex-wrap items-center gap-2 text-sm text-slate-300"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-4 w-4 shrink-0 opacity-70" />
              <span className="font-medium text-white">Our services</span>
            </nav>
            <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our services
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-200">
              Expert solutions · Assessment excellence
            </p>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Expert solutions | Assessment excellence
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Our team brings deep experience in assessment and online examination
              programmes. We stay close to product, process, and compliance so you
              get solutions that fit your context — from schools and colleges to
              enterprises and government bodies.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              From exam administration to analysis and reporting, we help you keep
              the process transparent and efficient end to end. Trust EduTexa to
              support your assessment needs with care and precision.
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-xl font-semibold text-slate-900">
              Our services include
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-10">
              {services.map((s) => (
                <article
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-sky-200 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-orange)] text-sm font-bold text-white">
                      {s.n}
                    </span>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                      <s.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed">{s.body}</p>
                  <Link
                    href={s.href}
                    className="mt-6 inline-block text-sm font-semibold text-[var(--brand-blue)] transition hover:text-[var(--brand-orange)] hover:underline"
                  >
                    {s.cta} →
                  </Link>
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
