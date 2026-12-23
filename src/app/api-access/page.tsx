import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "../tour/logo";
import { ApiAccessForm } from "./form";

// Not for search engines: the page is only useful to the people who asked.
export const metadata: Metadata = {
  title: "Request API access — synapse",
  robots: { index: false, follow: false },
};

export default function ApiAccessPage() {
  return (
    <main className="min-h-screen bg-[var(--surface-2)]">
      <header className="border-b border-[var(--border)] bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-lg font-semibold tracking-[-0.01em]">synapse</span>
          </Link>
          <Link
            href="/#demo"
            className="rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-strong)]"
          >
            Book a demo
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 py-16">
        <p className="mb-4 text-xs font-semibold text-[var(--brand)]">Developers</p>
        <h1 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Request API access</h1>
        <p className="mt-5 text-lg text-[var(--muted)]">
          The full API reference is for clubs and partners we work with. Tell us who you are and we&apos;ll reply
          by email.
        </p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Want to see what is open first? Read the{" "}
          <Link href="/docs/developers/" className="text-[var(--brand)] underline underline-offset-4">
            developer guides
          </Link>
          .
        </p>

        <div className="mt-10">
          <ApiAccessForm />
        </div>
      </div>
    </main>
  );
}
