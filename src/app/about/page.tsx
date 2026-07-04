import type { Metadata } from "next";
import { Container, Section, Eyebrow, Button } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story | Daily Origins",
  description:
    "Why Daily Origins started with one product, one ratio, and a 800-year-old fruit — the story behind Off Sugar.",
};

const VALUES = [
  {
    title: "Radical Simplicity",
    detail:
      "Two ingredients. No fillers, no bulking agents, no maltodextrin to cut costs. If it's not doing something for your recipe, it's not in the pack.",
  },
  {
    title: "Full Transparency",
    detail:
      "Every gram of Off Sugar's nutrition panel is on the pack and on this site — no hidden carbs, no rounded-down sugar content.",
  },
  {
    title: "Made for the Indian Kitchen",
    detail:
      "Priced, packed and measured for how India actually cooks — by the spoon, the cup, and the katori, not by imported serving sizes.",
  },
  {
    title: "Zero Compromise on Taste",
    detail:
      "No bitter aftertaste, no cooling sensation. Off Sugar was tuned specifically against Indian tea, coffee and dessert recipes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section className="bg-cream pt-20 pb-16 md:pt-28">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Our Story</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
              We didn&apos;t invent monk fruit. We just brought it home.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Daily Origins started with a single, narrow question: could a sweetener
              swap into an Indian kitchen exactly the way sugar does, without asking
              anyone to change how they cook? Off Sugar is our answer — and, for now,
              our only product.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section className="border-t border-line bg-cream-deep">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <Eyebrow>A history first</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              800 years in the Guangxi hills.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="leading-relaxed text-ink-soft">
              Monk fruit — Luo Han Guo — has been cultivated in the misty hills of
              Guangxi, southern China, since Buddhist monks first grew it as both food
              and remedy centuries ago. It stayed a regional secret for most of its
              history: intensely sweet, naturally calorie-free, and almost unknown
              outside China until recent decades.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Daily Origins pairs that extract with fermented erythritol in a 1:1
              ratio with sugar, so the ingredient&apos;s 800-year history doesn&apos;t
              require a single change to your recipe.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-cream">
        <Container>
          <Reveal className="max-w-xl">
            <Eyebrow>Why one product</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              This is the only decision we&apos;ve made so far.
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Off Sugar isn&apos;t the first item in a catalogue — it&apos;s the one
              thing we set out to get right before considering anything else. We would
              rather ship one sweetener that disappears into your recipes than five
              that ask you to relearn them.
            </p>
          </Reveal>

          <RevealGroup className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {VALUES.map((v) => (
              <RevealItem key={v.title} className="border-t border-line pt-6">
                <h3 className="font-display text-xl font-medium text-ink">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {v.detail}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section className="bg-obsidian text-on-obsidian">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Try the one product we&apos;ve made.
          </h2>
          <Button href="/product" variant="onDark">
            Shop Off Sugar
          </Button>
        </Container>
      </Section>
    </>
  );
}
