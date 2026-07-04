import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Eyebrow, Badge } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { GlanceRow } from "@/components/ComparisonTable";

export const metadata: Metadata = {
  title: "The Science | Daily Origins",
  description:
    "How monk fruit extract and erythritol create sweetness without sugar, calories or glycemic impact.",
};

const TOPICS = [
  {
    title: "Where the sweetness comes from",
    body: "Monk fruit gets its intensity from mogrosides — antioxidant compounds that are roughly 150–250 times sweeter than sugar by weight, yet contribute no calories on their own. Erythritol, a sugar alcohol that occurs naturally in small amounts in fruits like pears and grapes, adds bulk and texture so Off Sugar behaves like sugar in your hand and in a recipe.",
  },
  {
    title: "Why it doesn't spike blood sugar",
    body: "Neither mogrosides nor erythritol are metabolized the way sucrose is. Erythritol is absorbed in the small intestine and passes through the body largely unchanged, without triggering an insulin response — which is why Off Sugar carries a glycemic index of 0.",
  },
  {
    title: "Digestion & tolerance",
    body: "Erythritol is one of the best-tolerated sugar alcohols precisely because most of it is excreted unchanged rather than fermented in the gut — the mechanism that causes bloating with sweeteners like sorbitol or xylitol. As with any concentrated sweetener, we recommend easing in if you're using large quantities for the first time.",
  },
  {
    title: "Who it's formulated for",
    body: "Off Sugar is built for people managing blood sugar (diabetic and pre-diabetic diets), following low-carb or ketogenic eating, or simply reducing calorie intake without giving up sweetness in tea, coffee or dessert.",
  },
];

export default function SciencePage() {
  return (
    <>
      <Section className="pt-14 md:pt-20">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>The Science</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
              Two ingredients. One clear reason each is there.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Off Sugar is formulated from monk fruit extract and erythritol — nothing
              added to mask taste, nothing added to cut cost. Here&apos;s exactly how
              each ingredient works.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge>Monk Fruit Extract</Badge>
              <Badge>Erythritol</Badge>
              <Badge>Glycemic Index 0</Badge>
            </div>
          </Reveal>
          <div className="mt-12">
            <GlanceRow />
          </div>
        </Container>
      </Section>

      <Reveal className="border-t border-line">
        <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
          <Image
            src="/Product/offsugar4.jpg"
            alt="Off Sugar pack with monk fruit sweetener crystals"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </Reveal>

      <Section className="border-t border-line bg-paper">
        <Container>
          <RevealGroup className="grid gap-10 md:grid-cols-2">
            {TOPICS.map((t) => (
              <RevealItem key={t.title}>
                <h2 className="font-display text-2xl text-ink">{t.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{t.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container>
          <Reveal className="rounded-3xl border border-line bg-forest-tint p-8 md:p-10">
            <h2 className="font-display text-2xl text-ink">A note on moderation</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
              Off Sugar is designed to be used the way you&apos;d use sugar — by the
              spoon, in everyday quantities. As with any concentrated sweetener,
              very large single servings of erythritol can cause mild digestive
              discomfort in some people. If you&apos;re new to it, start with your
              usual sugar quantity and adjust to taste.
            </p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
