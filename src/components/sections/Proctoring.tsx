import Image from "next/image";
import { Check } from "lucide-react";
import { IMAGES, VIDEOS } from "@/lib/media";
import { SectionVideo } from "@/components/ui/SectionVideo";

const features = [
  "Admin & proctor control levels",
  "Secure exam environment & browser lockdown",
  "AI + manual flags and recorded sessions",
  "Audio & background checks",
  "Iris & face checks, multi-device support",
  "Live monitoring and reports",
];

export function Proctoring() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Remote exam AI proctoring with human control
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Combine automated integrity signals with human oversight for fair,
              defensible outcomes.
            </p>
            <ul className="mt-8 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 shadow-md">
              <Image
                src={IMAGES.proctoring}
                alt="Remote learning and monitoring"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="space-y-6">
            <SectionVideo
              src={VIDEOS.proctoring}
              title="Sample: session recording & monitoring (placeholder)"
            />
            <p className="text-center text-xs text-slate-500">
              Use native controls to play, pause, and adjust volume.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
