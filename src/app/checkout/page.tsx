import { Container, Section, Eyebrow } from "@/components/ui";
import { CheckoutForm } from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <Section className="pt-14 md:pt-20">
      <Container>
        <Eyebrow>Checkout</Eyebrow>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink">Complete Your Order</h1>
        <div className="mt-10">
          <CheckoutForm />
        </div>
      </Container>
    </Section>
  );
}
