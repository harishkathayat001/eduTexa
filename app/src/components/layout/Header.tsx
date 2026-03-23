"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { BrandLogo } from "@/components/layout/BrandLogo";

const nav = [
  {
    label: "Education",
    href: "/our-services",
    children: [
      { label: "Schools & Colleges", href: "/our-services" },
      { label: "Universities", href: "/#education" },
      { label: "Coaching Institutes", href: "/#education" },
    ],
  },
  {
    label: "Government Exams",
    href: "/government-exams",
    children: [
      { label: "Recruitment Exams", href: "/government-exams" },
      { label: "Certification", href: "/government-exams" },
      { label: "Licensing Assessment", href: "/government-exams" },
    ],
  },
  {
    label: "Enterprises",
    href: "/#enterprises",
    children: [
      { label: "Online Exams", href: "/#delivery" },
      { label: "Digi OMR & OSM", href: "/#evaluation" },
      { label: "Hybrid & Offline", href: "/#delivery" },
    ],
  },
  { label: "Company", href: "/#footer" },
  { label: "Resources", href: "/#blog" },
] as const;

export function Header() {
  const { openDemo } = useDemoModal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="border-b border-slate-200/80 bg-gradient-to-r from-[var(--brand-blue-soft)]/90 to-[var(--brand-orange-soft)]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:info@edutexa.com"
              className="flex min-w-0 items-center gap-2 font-medium text-[var(--brand-blue)] transition hover:text-[var(--brand-blue-light)]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
              <span className="truncate">info@edutexa.com</span>
            </a>
            <a
              href="tel:+919599072352"
              className="flex items-center gap-2 whitespace-nowrap font-medium text-[var(--brand-orange)] transition hover:text-[var(--brand-orange-light)]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[var(--brand-orange)]" />
              +91 95990 72352
            </a>
          </div>
          <button
            type="button"
            onClick={openDemo}
            className="shrink-0 rounded-md bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Request Demo
          </button>
        </div>
      </div>

      <div className="mx-auto flex min-h-[5.25rem] max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:min-h-[5.75rem] sm:px-6 lg:min-h-[6rem] lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center py-1.5"
          aria-label="EduTexa home"
        >
          <BrandLogo variant="header" priority />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setExpanded(item.label)}
                onMouseLeave={() => setExpanded(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[var(--brand-blue-soft)] hover:text-[var(--brand-blue)]"
                  aria-expanded={expanded === item.label}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4 opacity-70" aria-hidden />
                </Link>
                {expanded === item.label && (
                  <div className="absolute left-0 top-full pt-1">
                    <div className="min-w-[220px] rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                      {item.children.map((c) => (
                        <Link
                          key={c.label}
                          href={c.href}
                          className="block px-4 py-2 text-sm text-slate-700 transition hover:bg-[var(--brand-orange-soft)] hover:text-[var(--brand-orange)]"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={"href" in item ? item.href : "#"}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[var(--brand-blue-soft)] hover:text-[var(--brand-blue)]"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <div key={item.label}>
                <Link
                  href={"href" in item ? item.href : "#"}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-800"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
                {"children" in item &&
                  item.children?.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="block py-1.5 pl-6 text-sm text-slate-600"
                      onClick={() => setMenuOpen(false)}
                    >
                      {c.label}
                    </Link>
                  ))}
              </div>
            ))}
            <a
              href="tel:+919599072352"
              className="mt-2 flex items-center gap-2 px-3 py-2 text-sm font-medium text-[var(--brand-orange)]"
            >
              <Phone className="h-4 w-4" />
              +91 95990 72352
            </a>
            <button
              type="button"
              className="mt-2 rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)] px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => {
                setMenuOpen(false);
                openDemo();
              }}
            >
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
