"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.error ?? "Something went wrong. Please try again shortly.",
        );
        return;
      }

      setStatus("success");
      setMessage("Thanks — you’re on the list. We’ll be in touch.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Check your connection and try again.");
    }
  }

  return (
    <section className="border-t border-slate-200 bg-gradient-to-br from-[var(--brand-blue)] via-[#1e40af] to-[var(--brand-orange)] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">Stay updated</h2>
          <p className="mt-2 text-white/90">
            Get the latest on exam management solutions and industry insights.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organization.com"
              className="min-h-12 w-full max-w-md rounded-full border border-white/25 bg-white/15 px-5 text-white placeholder:text-white/60 focus:border-white focus:outline-none focus:ring-2 focus:ring-orange-300/50 sm:min-w-0"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="min-h-12 rounded-full bg-white px-8 text-sm font-semibold text-[var(--brand-orange)] shadow-lg transition enabled:hover:bg-[var(--brand-orange-soft)] enabled:hover:text-[var(--brand-blue)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Sending…" : "Subscribe"}
            </button>
          </form>
          {message ? (
            <p
              className={`mt-4 text-sm font-medium ${
                status === "success" ? "text-white" : "text-amber-200"
              }`}
              role="status"
            >
              {message}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
