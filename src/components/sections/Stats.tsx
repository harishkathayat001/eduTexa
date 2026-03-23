"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IMAGES } from "@/lib/media";

const items = [
  {
    id: "years",
    end: 8,
    format: (n: number) => `${n}+`,
    label: "Years of exam delivery",
  },
  {
    id: "candidates",
    end: 20,
    format: (n: number) => `${n} Lakh+`,
    label: "Candidates evaluated",
  },
  {
    id: "cities",
    end: 145,
    format: (n: number) => `${n}+`,
    label: "Cities covered",
  },
  {
    id: "centres",
    end: 1000,
    format: (n: number) => `${n.toLocaleString("en-IN")}+`,
    label: "Exam centres enabled",
  },
] as const;

/** Slower, smoother count */
const DURATION_MS = 4200;
/** Each stat starts counting after the previous (wave effect) */
const STAGGER_MS = 300;
const BASE_DELAY_MS = 450;

function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5);
}

function AnimatedStat({
  end,
  format,
  label,
  index,
  sectionActive,
}: {
  end: number;
  format: (n: number) => string;
  label: string;
  index: number;
  sectionActive: boolean;
}) {
  const [value, setValue] = useState(0);
  const [counting, setCounting] = useState(false);

  useEffect(() => {
    if (!sectionActive) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(end);
      return;
    }

    const delayMs = BASE_DELAY_MS + index * STAGGER_MS;
    const timeoutId = window.setTimeout(() => {
      setCounting(true);
      let startTs: number | null = null;
      let frame = 0;

      const tick = (ts: number) => {
        if (startTs === null) startTs = ts;
        const elapsed = ts - startTs;
        const p = Math.min(elapsed / DURATION_MS, 1);
        setValue(Math.round(end * easeOutQuint(p)));
        if (p < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setCounting(false);
        }
      };
      frame = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      setCounting(false);
    };
  }, [sectionActive, end, index]);

  return (
    <div
      className={`text-center transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        sectionActive ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      }`}
      style={{
        transitionDelay: `${index * 130}ms`,
      }}
    >
      <p
        className={`text-3xl font-bold tabular-nums text-white sm:text-4xl ${
          counting ? "animate-stats-glow" : ""
        }`}
      >
        {format(value)}
      </p>
      <p
        className={`mt-2 text-sm text-slate-200 transition-opacity duration-700 ${
          sectionActive ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDelay: `${index * 130 + 180}ms`,
        }}
      >
        {label}
      </p>
    </div>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sectionActive, setSectionActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSectionActive(true);
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-y border-slate-200 py-14">
      <div className="absolute inset-0">
        <Image
          src={IMAGES.statsBg}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden
        />
      </div>
      <div className="absolute inset-0 bg-slate-900/70" aria-hidden />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className={`text-center text-2xl font-bold text-white transition-all duration-[800ms] ease-out ${
            sectionActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          Proven track record
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {items.map((s, index) => (
            <AnimatedStat
              key={s.id}
              end={s.end}
              format={s.format}
              label={s.label}
              index={index}
              sectionActive={sectionActive}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
