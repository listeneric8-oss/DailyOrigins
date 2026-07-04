import type { Metadata } from "next";
import { EnvelopeSimple, Phone, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact | Daily Origins",
  description: "Get in touch with Daily Origins about Off Sugar orders or questions.",
};

export default function ContactPage() {
  return (
    <Section className="pt-14 md:pt-20">
      <Container className="grid gap-14 md:grid-cols-2">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            We&apos;d love to hear from you.
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
            Questions about an order, bulk purchases, or just want to say hello —
            reach out and we&apos;ll get back to you within 1–2 business days.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-ink-soft">
            <li className="flex items-center gap-3">
              <EnvelopeSimple size={18} className="text-forest" /> {COMPANY.supportEmail}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-forest" /> +91 00000 00000
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-forest" /> {COMPANY.addressLine}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </Section>
  );
}
