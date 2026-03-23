"use client";

import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function ContactStrip() {
  const { openDemo } = useDemoModal();

  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-slate-500">Ready to get started?</p>
        <p className="mt-2 text-lg text-slate-800">
          Email{" "}
          <a
            href="mailto:info@edutexa.com"
            className="font-semibold text-[var(--brand-blue)] underline-offset-2 transition hover:text-[var(--brand-orange)] hover:underline"
          >
            info@edutexa.com
          </a>{" "}
          or call{" "}
          <a
            href="tel:+919599072352"
            className="font-semibold text-[var(--brand-orange)] underline-offset-2 transition hover:text-[var(--brand-blue)] hover:underline"
          >
            +91 95990 72352
          </a>
        </p>
        <button
          type="button"
          onClick={openDemo}
          className="mt-6 rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
        >
          Request demo
        </button>
      </div>
    </section>
  );
}
