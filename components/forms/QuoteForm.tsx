"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

const SERVICES = ["Heating & Cooling (HVAC)", "Plumbing", "Electrical", "Not sure / Other"];
const URGENCY = ["Emergency — ASAP", "Within a few days", "Just planning / pricing"];

const inputBase =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint transition-colors focus:border-brand-500";
const labelBase = "mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-muted";

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please call us at (555) 010-4729.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Couldn't reach the server. Please call us at (555) 010-4729.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-positive/15 text-positive">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold">Request received!</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
          Thanks — a Northwind specialist will reach out shortly. For anything urgent,
          call us right now at <span className="text-ink">(555) 010-4729</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>Name *</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" className={inputBase} />
        </div>
        <div>
          <label htmlFor="phone" className={labelBase}>Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={inputBase} />
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={inputBase} />
        </div>
        <div>
          <label htmlFor="zip" className={labelBase}>ZIP code</label>
          <input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" placeholder="97209" className={inputBase} />
        </div>
        <div>
          <label htmlFor="service" className={labelBase}>Service needed</label>
          <select id="service" name="service" defaultValue={SERVICES[0]} className={cn(inputBase, "appearance-none")}>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="urgency" className={labelBase}>How soon?</label>
          <select id="urgency" name="urgency" defaultValue={URGENCY[1]} className={cn(inputBase, "appearance-none")}>
            {URGENCY.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className={labelBase}>What's going on?</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="e.g. My water heater is leaking and there's no hot water…"
          className={cn(inputBase, "resize-none")}
        />
      </div>

      {status === "error" && (
        <p className="mt-4 flex items-center gap-2 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-500 font-medium text-white transition-all duration-200 hover:bg-brand-400 disabled:opacity-60 glow-brand"
      >
        {status === "loading" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
        ) : (
          "Get my free quote"
        )}
      </button>
      <p className="mt-3 text-center text-xs text-ink-faint">
        No spam. We'll only use this to help with your request.
      </p>
    </form>
  );
}
