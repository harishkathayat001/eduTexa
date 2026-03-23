import Image from "next/image";
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  Shield,
} from "lucide-react";
import { IMAGES } from "@/lib/media";

const cards = [
  {
    title: "Exam delivery modes",
    desc: "Internet, campus labs, LAN/PXE offline, and paperless digital formats.",
    icon: Building2,
    image: IMAGES.capabilities.delivery,
    alt: "Exam hall with computers",
  },
  {
    title: "Evaluation & results",
    desc: "On-Screen Marking (OSM) and high-speed OMR scanning for faster outcomes.",
    icon: ClipboardCheck,
    image: IMAGES.capabilities.evaluation,
    alt: "Assessment and grading",
  },
  {
    title: "Exam operations",
    desc: "Centres, trained manpower, mock drills, and real-time exam-day support.",
    icon: BarChart3,
    image: IMAGES.capabilities.operations,
    alt: "Team planning operations",
  },
  {
    title: "Security & surveillance",
    desc: "Biometrics, CCTV monitoring, audits, and incident reporting.",
    icon: Shield,
    image: IMAGES.capabilities.security,
    alt: "Security and technology",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our core examination capabilities
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Enable secure examinations across delivery, evaluation, operations,
            and security.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <article
              key={c.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[var(--brand-blue)]/30 hover:shadow-md"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)] transition group-hover:bg-[var(--brand-orange-soft)] group-hover:text-[var(--brand-orange)]">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {c.desc}
                </p>
                <p className="mt-4 text-sm font-semibold text-[var(--brand-blue)] transition group-hover:text-[var(--brand-orange)]">
                  Learn more →
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
