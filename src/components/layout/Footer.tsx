import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Our services", href: "/our-services" },
  { label: "Education", href: "/#education" },
  { label: "Government", href: "/government-exams" },
  { label: "Enterprises", href: "/#enterprises" },
  { label: "Company", href: "/#footer" },
  { label: "Resources", href: "/#blog" },
];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center" aria-label="EduTexa home">
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A secure examination and assessment platform for institutions,
              government bodies, and enterprises — online, offline, and hybrid
              exams at scale across India.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Category
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((l, i) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className={`text-sm text-slate-400 transition hover:underline ${
                      i % 2 === 0
                        ? "hover:text-[var(--brand-blue-light)]"
                        : "hover:text-[var(--brand-orange-light)]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>Uttam Nagar, New Delhi, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--brand-blue-light)]" />
                <a
                  href="mailto:info@edutexa.com"
                  className="transition hover:text-[var(--brand-blue-light)]"
                >
                  info@edutexa.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[var(--brand-orange-light)]" />
                <a
                  href="tel:+919599072352"
                  className="transition hover:text-[var(--brand-orange-light)]"
                >
                  +91 95990 72352
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} EduTexa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
