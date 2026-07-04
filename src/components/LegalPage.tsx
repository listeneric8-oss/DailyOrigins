import type { ReactNode } from "react";
import { Container, Section, Eyebrow } from "./ui";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <Section className="pt-14 md:pt-20">
      <Container className="max-w-3xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 font-display text-4xl text-ink">{title}</h1>
        <p className="mt-2 text-sm text-ink-faint">Last updated: {updated}</p>

        <div className="mt-6 rounded-2xl border border-gold/40 bg-rust-tint px-5 py-4 text-sm text-ink-soft">
          <strong className="text-ink">Template notice:</strong> this page is a
          starting draft. Replace every{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 text-xs">[bracketed]</code>{" "}
          placeholder with your registered business details, and have it reviewed
          before publishing live.
        </div>

        <div className="prose-legal mt-10 space-y-6 text-sm leading-relaxed text-ink-soft [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-ink [&_strong]:text-ink">
          {children}
        </div>
      </Container>
    </Section>
  );
}
