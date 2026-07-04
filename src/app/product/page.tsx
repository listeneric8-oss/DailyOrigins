import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Eyebrow, Badge } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ProductPurchasePanel } from "@/components/ProductPurchasePanel";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PRODUCT } from "@/lib/product";

export const metadata: Metadata = {
  title: "Off Sugar — 1:1 Monk Fruit Sweetener | Daily Origins",
  description: PRODUCT.description,
};

export default function ProductPage() {
  return (
    <>
      <Section className="pt-14 md:pt-16">
        <Container className="grid gap-14 md:grid-cols-2">
          <Reveal className="mx-auto w-full max-w-sm md:sticky md:top-28 md:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white">
              <Image
                src="/Product/offsugar2.png"
                alt="Off Sugar 250g pack by Daily Origins, studio shot"
                fill
                priority
                sizes="(max-width: 768px) 384px, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Eyebrow>Daily Origins</Eyebrow>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {PRODUCT.name}
            </h1>
            <p className="mt-2 text-lg text-ink-soft">{PRODUCT.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRODUCT.ingredients.map((ing) => (
                <Badge key={ing}>{ing}</Badge>
              ))}
            </div>
            <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
              {PRODUCT.description}
            </p>

            <div className="mt-8">
              <ProductPurchasePanel />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line bg-paper">
        <Container className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <Eyebrow>Nutrition</Eyebrow>
            <h2 className="mt-4 font-display text-2xl text-ink">Nutrition Facts (Approx.)</h2>
            <p className="mt-2 text-sm text-ink-faint">
              Serving size: {PRODUCT.nutrition.servingSize} · ~{Math.floor(PRODUCT.servingsPerPack)} servings per pack
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-cream">
              <div className="grid grid-cols-3 border-b border-line bg-cream-deep px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                <span>Nutrient</span>
                <span className="text-right">Per 100g</span>
                <span className="text-right">Per {PRODUCT.nutrition.servingSize.split(" ")[0]}</span>
              </div>
              <dl className="divide-y divide-line">
                {PRODUCT.nutrition.facts.map((row) => (
                  <div key={row.label} className="grid grid-cols-3 px-5 py-3.5 text-sm">
                    <dt className="text-ink-soft">{row.label}</dt>
                    <dd className="text-right font-medium text-ink">{row.per100g}</dd>
                    <dd className="text-right font-medium text-ink">{row.perServing}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>Vs. Sugar</Eyebrow>
            <h2 className="mt-4 font-display text-2xl text-ink">How It Compares</h2>
            <div className="mt-6">
              <ComparisonTable />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container>
          <Reveal className="max-w-xl">
            <Eyebrow>How to use</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
              Measure it exactly like sugar.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PRODUCT.usage.map((use, i) => (
              <Reveal
                key={use}
                delay={i * 0.05}
                className="flex items-start gap-4 rounded-2xl border border-line bg-paper p-6"
              >
                <span className="font-display text-2xl text-rust">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-ink-soft">{use}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
