import Image from "next/image";
import { FileSearch, ScanLine } from "lucide-react";
import { IMAGES, VIDEOS } from "@/lib/media";
import { SectionVideo } from "@/components/ui/SectionVideo";

export function Evaluation() {
  return (
    <section id="evaluation" className="scroll-mt-24 border-y border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Digital evaluation &amp; results
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Faster, traceable, and fully auditable evaluation built for scale.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
            <Image
              src={IMAGES.evaluation}
              alt="Digital learning and assessment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <SectionVideo
            src={VIDEOS.intro}
            title="Sample: evaluation workflow walkthrough (placeholder)"
          />
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[var(--brand-blue)] shadow-sm">
              <FileSearch className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-slate-900">
              On-Screen Marking (OSM)
            </h3>
            <p className="mt-2 text-slate-600">
              Evaluate descriptive answers digitally with full control and
              traceability.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>• Centralised evaluator access</li>
              <li>• Annotation-based checking</li>
              <li>• Role-based permissions &amp; audit trail</li>
              <li>• Re-evaluation support</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[var(--brand-orange)] shadow-sm">
              <ScanLine className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-slate-900">
              OMR scanning
            </h3>
            <p className="mt-2 text-slate-600">
              Automate objective answer checking with speed, accuracy, and
              transparency.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>• High-volume scanning throughput</li>
              <li>• Barcode-based tracking</li>
              <li>• Error-free scoring</li>
              <li>• Instant result processing</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
