import Image from "next/image";
import { Building, Globe, Laptop, Printer } from "lucide-react";
import { IMAGES, VIDEOS } from "@/lib/media";
import { SectionVideo } from "@/components/ui/SectionVideo";

const modes = [
  {
    id: "ibt",
    title: "Web-based (IBT)",
    short: "Internet-based testing",
    icon: Globe,
    image: IMAGES.delivery.ibt,
    imageAlt: "Laptop on a desk",
    bullets: [
      "Secure browser lockdown over the internet.",
      "AI-based remote proctoring and authentication.",
      "Real-time monitoring with alerts and recordings.",
    ],
  },
  {
    id: "lan",
    title: "Offline LAN (PXE)",
    short: "Intranet exam delivery",
    icon: Laptop,
    image: IMAGES.delivery.lan,
    imageAlt: "Server room equipment",
    bullets: [
      "LAN/PXE with central server control.",
      "Whitelisted devices and restricted browser.",
      "On-ground CCTV, logs, and technical supervision.",
    ],
  },
  {
    id: "cbt",
    title: "Lab-based (CBT)",
    short: "Controlled lab infrastructure",
    icon: Building,
    image: IMAGES.delivery.cbt,
    imageAlt: "Computer lab classroom",
    bullets: [
      "Computer-based exams in dedicated labs.",
      "No dependency on personal devices or public internet.",
      "Access control and invigilation built in.",
    ],
  },
  {
    id: "paper",
    title: "Paper-based",
    short: "Traditional hall + digitisation",
    icon: Printer,
    image: IMAGES.delivery.paper,
    imageAlt: "Written examination",
    bullets: [
      "Secure logistics and custody controls.",
      "High-speed OMR scanning and digitisation.",
      "Faster evaluation with full audit trails.",
    ],
  },
];

export function DeliveryModes() {
  return (
    <section id="delivery" className="scroll-mt-24 bg-slate-100/80 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Examination delivery modes
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose the model that fits your security, scale, and infrastructure.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <SectionVideo
            src={VIDEOS.platform}
            title="Sample: multi-platform delivery overview (placeholder)"
          />
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {modes.map((m) => (
            <article
              key={m.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={m.image}
                  alt={m.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-orange)] text-white">
                    <m.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {m.title}
                    </h3>
                    <p className="text-sm text-slate-500">{m.short}</p>
                  </div>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm font-semibold text-[var(--brand-blue)]">
                  Know more →
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
