import type { Metadata } from "next";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { FAQAccordion } from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ | Daily Origins",
  description: "Common questions about Off Sugar — usage, safety, shipping and returns.",
};

const FAQS = [
  {
    question: "Is Off Sugar really a 1:1 replacement for sugar?",
    answer:
      "Yes. Use the same spoon, cup or katori measurement you'd use for sugar — in tea, coffee, baking or traditional sweets. No conversion charts or adjusted ratios needed.",
  },
  {
    question: "Does it taste like sugar?",
    answer:
      "Off Sugar is formulated specifically to avoid the bitter or cooling aftertaste common to some monk fruit and stevia products, particularly against Indian tea, coffee and dessert recipes. It won't be molecule-for-molecule identical, but most people don't notice a difference in everyday use.",
  },
  {
    question: "Is it safe for diabetics?",
    answer:
      "Off Sugar has a glycemic index of 0 and doesn't spike blood sugar, which is why many people managing diabetes choose monk fruit and erythritol sweeteners. That said, this isn't medical advice — please check with your doctor before making dietary changes for a health condition.",
  },
  {
    question: "Can I use it for baking?",
    answer:
      "Yes, cup for cup. One difference worth knowing: erythritol doesn't caramelize or brown the way sugar does, so baked goods may look slightly paler and hold a little less moisture. Taste and sweetness stay consistent.",
  },
  {
    question: "Is it keto-friendly?",
    answer:
      "Yes. Erythritol is not metabolized for energy the way sugar is, so it's widely used in ketogenic and low-carb diets without affecting ketosis.",
  },
  {
    question: "How should I store it?",
    answer:
      "Keep the pack sealed in a cool, dry place away from direct sunlight. See the best-before date printed on the pack.",
  },
  {
    question: "Where do you ship, and how long does it take?",
    answer:
      "We currently ship across India. Orders are dispatched within 1–2 business days and typically arrive within 3–6 business days depending on your location.",
  },
  {
    question: "What if I want to return it?",
    answer:
      "Unopened packs can be returned within 7 days of delivery. See our Shipping & Returns page for the full policy.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Cards, UPI, net banking and major wallets, processed securely through Razorpay at checkout.",
  },
];

export default function FaqPage() {
  return (
    <Section className="pt-14 md:pt-20">
      <Container className="max-w-3xl">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Questions, answered.
          </h1>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <FAQAccordion items={FAQS} />
        </Reveal>
      </Container>
    </Section>
  );
}
