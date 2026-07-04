import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Container, Section, Button } from "@/components/ui";
import { formatINR } from "@/lib/product";
import { prisma } from "@/lib/prisma";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderId } = await searchParams;
  const order = orderId ? await prisma.order.findUnique({ where: { id: orderId } }) : null;

  return (
    <Section className="pt-14 md:pt-24">
      <Container className="flex flex-col items-center text-center">
        <CheckCircle size={56} weight="fill" className="text-forest" />
        <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink">Order Confirmed</h1>
        <p className="mt-3 max-w-md text-ink-soft">
          {order
            ? `Thank you, ${order.name}. We've received your order and will ship it within 1–2 business days.`
            : "Thank you for your order. We'll ship it within 1–2 business days."}
        </p>

        {order && (
          <div className="mt-8 w-full max-w-sm rounded-3xl border border-line bg-paper p-7 text-left">
            <div className="flex justify-between text-sm text-ink-soft">
              <span>Order ID</span>
              <span className="font-medium text-ink">{order.id.slice(0, 10).toUpperCase()}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-ink-soft">
              <span>Quantity</span>
              <span className="font-medium text-ink">{order.quantity} × Off Sugar</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-ink-soft">
              <span>Amount</span>
              <span className="font-medium text-ink">{formatINR(order.amount)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-ink-soft">
              <span>Status</span>
              <span className="font-medium text-forest">{order.status}</span>
            </div>
          </div>
        )}

        <Button href="/" className="mt-8">
          Back to Home
        </Button>
      </Container>
    </Section>
  );
}
