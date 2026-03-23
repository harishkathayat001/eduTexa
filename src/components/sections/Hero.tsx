"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { HERO_SLIDES } from "@/lib/hero-slides";

const AUTO_MS = 5000;

function SliderControls({
  index,
  onSelect,
  onPrev,
  onNext,
  className = "",
}: {
  index: number;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-start gap-2 sm:gap-3 ${className}`}
      role="group"
      aria-label="Hero slides"
    >
      <button
        type="button"
        onClick={onPrev}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--brand-blue)]/25 bg-white text-[var(--brand-blue)] shadow-md transition hover:border-[var(--brand-orange)]/40 hover:text-[var(--brand-orange)]"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-2 px-1">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => onSelect(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-8 bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)]"
                : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onNext}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--brand-orange)]/25 bg-white text-[var(--brand-orange)] shadow-md transition hover:border-[var(--brand-blue)]/40 hover:text-[var(--brand-blue)]"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

export function Hero() {
  const { openDemo } = useDemoModal();
  const [index, setIndex] = useState(0);
  const n = HERO_SLIDES.length;

  const goPrev = () => setIndex((i) => (i - 1 + n) % n);
  const goNext = () => setIndex((i) => (i + 1) % n);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % n);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [n]);

  return (
    <section className="relative overflow-hidden bg-[var(--hero-bg)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_70%_20%,rgba(59,130,246,0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        <div className="relative min-h-0">
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={slide.title}
              className={`grid gap-6 transition-opacity duration-500 ease-out sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-14 ${
                i === index
                  ? "relative z-10 opacity-100"
                  : "pointer-events-none absolute inset-0 z-0 opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <div className="max-w-xl lg:pt-1">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem] xl:text-[2.75rem] lg:leading-[1.12]">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">
                  {slide.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
                  <button
                    type="button"
                    id="demo"
                    onClick={openDemo}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <Phone className="h-4 w-4" />
                    Request demo
                  </button>
                  <a
                    href="#capabilities"
                    className="text-sm font-semibold text-[var(--brand-orange)] underline decoration-[var(--brand-blue)]/30 underline-offset-4 transition hover:text-[var(--brand-blue)]"
                  >
                    Explore capabilities
                  </a>
                </div>

                {/* Always directly under CTAs so arrows + dots stay in the first fold on all viewports */}
                <div className="mt-5 sm:mt-6">
                  <SliderControls
                    index={index}
                    onSelect={setIndex}
                    onPrev={goPrev}
                    onNext={goNext}
                  />
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
                <div
                  className="pointer-events-none absolute -right-3 -bottom-3 h-[88%] w-[92%] rounded-3xl bg-gradient-to-br from-sky-200/60 to-orange-100/50 sm:-right-4 sm:-bottom-4 lg:-right-5 lg:-bottom-5"
                  aria-hidden
                />
                <div className="relative aspect-[16/10] max-h-[min(40vh,300px)] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl sm:max-h-[min(44vh,340px)] lg:aspect-[4/3] lg:max-h-[min(52vh,440px)] xl:max-h-[min(48vh,480px)]">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={i === 0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
