"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { isFreeEmail } from "../free-email";
import { submitToWeb3Forms } from "../web3forms";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface-1)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[var(--brand)]";

/**
 * Request for API reference access. Sent through web3forms.ts like the demo
 * form. The subject says "free email address" when the sender uses a consumer
 * mailbox, so we can tell a client from someone else at a glance.
 */
export function ApiAccessForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [freeEmail, setFreeEmail] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  // After a successful send the form goes away: move focus to the confirmation.
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const free = isFreeEmail(payload.email ?? "");
    const name = payload.name ?? "";
    const company = payload.company ?? "";

    setStatus("sending");
    setError(null);

    try {
      await submitToWeb3Forms(
        `[synapse] API access request — ${name} (${company})${free ? " — free email address" : ""}`,
        { ...payload, emailType: free ? "free" : "work" },
      );
      setStatus("sent");
      form.reset(); // `e.currentTarget` is null after an await
      setFreeEmail(false);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-8 text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#fff" strokeWidth="2.5" aria-hidden>
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 ref={successRef} tabIndex={-1} className="text-xl font-semibold outline-none">
          Thanks, we have your request.
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">We&apos;ll reply to your email address.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6 sm:p-8"
    >
      {/* honeypot — hidden from humans, catches bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-[var(--ink-2)]">Name *</span>
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            className={field}
            placeholder="Jane Hart"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-[var(--ink-2)]">Club or company *</span>
          <input
            name="company"
            autoComplete="organization"
            required
            maxLength={160}
            className={field}
            placeholder="Ashgrove Members' Club"
          />
        </label>
        <div className="sm:col-span-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--ink-2)]">Work email *</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              className={field}
              placeholder="jane@ashgrove.example"
              aria-describedby="email-hint"
              onChange={(e) => setFreeEmail(isFreeEmail(e.currentTarget.value))}
            />
          </label>
          {/* Always rendered so the announcement works; takes no space until there is a hint. */}
          <span
            id="email-hint"
            aria-live="polite"
            className={`block text-xs text-[var(--muted)] ${freeEmail ? "mt-1.5" : ""}`}
          >
            {freeEmail ? "A work address helps us confirm who you are." : ""}
          </span>
        </div>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-medium text-[var(--ink-2)]">What are you building? *</span>
          <textarea
            name="message"
            required
            rows={4}
            maxLength={4000}
            className={`${field} resize-y`}
            placeholder="A members' portal that reads bookings and member details…"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-strong)] disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Request access"}
      </button>
      <p className="mt-3 text-xs text-[var(--muted)]">
        We use these details to decide on your request. If you&apos;re approved, we also keep a record of your
        visits for 90 days.
      </p>
    </form>
  );
}
