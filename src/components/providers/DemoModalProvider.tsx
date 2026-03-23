"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { X } from "lucide-react";

const DemoCtx = createContext<{ openDemo: () => void } | null>(null);

export function useDemoModal() {
  const ctx = useContext(DemoCtx);
  if (!ctx) {
    throw new Error("useDemoModal must be used within DemoModalProvider");
  }
  return ctx;
}

function DemoEnquiryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      setErrorMsg("");
    }
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-label="Close dialog"
      />
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <h2
          id="demo-modal-title"
          className="pl-10 pr-2 text-lg font-semibold text-slate-900"
        >
          Request a demo
        </h2>
        <p className="mt-1 pl-10 pr-2 text-sm text-slate-500">
          We&apos;ll get back to you shortly.
        </p>

        {status === "success" ? (
          <p className="mt-8 text-center text-slate-700">
            Thank you! Your enquiry has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="demo-name" className="sr-only">
                Your Name
              </label>
              <input
                id="demo-name"
                name="name"
                required
                maxLength={200}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25"
              />
            </div>
            <div>
              <label htmlFor="demo-email" className="sr-only">
                Your Email
              </label>
              <input
                id="demo-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/25"
              />
            </div>
            <div>
              <label htmlFor="demo-phone" className="sr-only">
                Your Phone
              </label>
              <input
                id="demo-phone"
                name="phone"
                type="tel"
                required
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your Phone"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/25"
              />
            </div>
            <div>
              <label htmlFor="demo-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="demo-message"
                name="message"
                required
                rows={4}
                maxLength={5000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20"
              />
            </div>
            {status === "error" && errorMsg && (
              <p className="text-sm text-red-600">{errorMsg}</p>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-orange)] py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:opacity-95 disabled:opacity-60"
            >
              {status === "loading" ? "Sending…" : "Submit"}
            </button>
          </form>
        )}

        {status === "success" && (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}

export function DemoModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const openDemo = useCallback(() => setOpen(true), []);

  return (
    <DemoCtx.Provider value={{ openDemo }}>
      {children}
      <DemoEnquiryModal open={open} onClose={() => setOpen(false)} />
    </DemoCtx.Provider>
  );
}
