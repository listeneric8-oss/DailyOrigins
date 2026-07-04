import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container, Section, Eyebrow, Button, Badge } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { ScrollFrameHero } from "@/components/ScrollFrameHero";
import { GlanceRow, ComparisonTable } from "@/components/ComparisonTable";
import { PRODUCT, formatINR } from "@/lib/product";

export default function Home() {
  return (
    <>
      <ScrollFrameHero />

      <div className="border-b border-line bg-cream py-10">
        <Container>
          <Reveal>
            <p className="text-center font-display text-xl font-medium tracking-tight text-ink md:text-2xl">
              &ldquo;Nature gave us the sweetness. We just turned the sugar off.&rdquo;
            </p>
          </Reveal>
        </Container>
      </div>

      <Section className="bg-cream">
        <Container>
          <Reveal className="max-w-xl">
            <Eyebrow>Why switch</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl">
              Everything sugar does.
              <br />
              Nothing sugar costs.
            </h2>
          </Reveal>
          <RevealGroup className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT.benefits.map((b) => (
              <RevealItem key={b.title} className="border-t border-line pt-6">
                <h3 className="font-display text-lg font-medium text-ink">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.1} className="mt-16">
            <GlanceRow />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-cream-deep">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <Eyebrow>How it compares</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Same kitchen habits. Different outcome.
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              No conversion charts, no bitter aftertaste, no blood sugar spike. Off
              Sugar was built to disappear into your existing recipes — not replace
              them.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PRODUCT.ingredients.map((ing) => (
                <Badge key={ing}>{ing}</Badge>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ComparisonTable />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-obsidian text-on-obsidian">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
          <Reveal>
            <Eyebrow>
              <span className="text-white/60">A history first</span>
            </Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
              800 years before it reached your kitchen.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-on-obsidian-soft">
              Monk fruit has sweetened kitchens in the Guangxi hills of southern China
              since Buddhist monks first cultivated it centuries ago. Daily Origins
              pairs that extract with fermented erythritol to bring it, at last, to
              the Indian table.
            </p>
            <Button
              href="/about"
              variant="outline"
              className="mt-6 border-white/25 text-on-obsidian hover:bg-white hover:text-ink"
            >
              Read Our Story <ArrowRight size={16} />
            </Button>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-cream">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Ready to make the switch?
          </h2>
          <p className="max-w-md text-ink-soft">
            One 250g pack, {formatINR(PRODUCT.price)}. Ships across India.
          </p>
          <Button href="/product" className="mt-2">
            Shop Off Sugar
          </Button>
        </Container>
      </Section>
    </>
  );
}
