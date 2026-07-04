import Link from "next/link";
import { InstagramLogo, EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { COMPANY } from "@/lib/company";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream-deep">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            Sweetness re-sourced from monk fruit and erythritol — one spoon, one ratio,
            no sugar. Made in India for the Indian kitchen.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Daily Origins on Instagram"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            <InstagramLogo size={18} weight="light" />
          </a>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-faint">
            Shop
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li><Link href="/product" className="hover:text-forest">Off Sugar — 250g</Link></li>
            <li><Link href="/science" className="hover:text-forest">The Science</Link></li>
            <li><Link href="/about" className="hover:text-forest">Our Story</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-faint">
            Support
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li><Link href="/faq" className="hover:text-forest">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-forest">Contact Us</Link></li>
            <li><Link href="/legal/shipping-returns" className="hover:text-forest">Shipping &amp; Returns</Link></li>
          </ul>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li className="flex items-center gap-2">
              <EnvelopeSimple size={16} /> {COMPANY.supportEmail}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +91 00000 00000
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-faint">
            Legal
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li><Link href="/legal/terms" className="hover:text-forest">Terms of Service</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-forest">Privacy Policy</Link></li>
            <li><Link href="/legal/shipping-returns" className="hover:text-forest">Refund Policy</Link></li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Daily Origins. Packed &amp; marketed by{" "}
            {COMPANY.legalName}, {COMPANY.addressLine}.
          </p>
          <p>FSSAI Lic. No. {COMPANY.fssaiLicense}</p>
        </Container>
      </div>
    </footer>
  );
}
