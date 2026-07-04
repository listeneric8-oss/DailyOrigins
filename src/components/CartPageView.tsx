"use client";

import { Minus, Plus, X, ShoppingBag } from "@phosphor-icons/react";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { formatINR } from "@/lib/product";
import { useMounted } from "@/lib/use-mounted";
import { Button, Container, Section, Eyebrow } from "./ui";

export function CartPageView() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <Section className="pt-14 md:pt-20">
        <Container className="flex flex-col items-center gap-5 py-16 text-center">
          <ShoppingBag size={44} weight="light" className="text-ink-faint" />
          <h1 className="font-display text-3xl text-ink">Your cart is empty</h1>
          <Button href="/product">Shop Off Sugar</Button>
        </Container>
      </Section>
    );
  }

  const total = cartTotal(items);

  return (
    <Section className="pt-14 md:pt-20">
      <Container>
        <Eyebrow>Cart</Eyebrow>
        <h1 className="mt-4 font-display text-4xl text-ink">Your Cart</h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.6fr_1fr]">
          <ul className="divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-5 py-6">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-forest-tint font-display text-sm text-forest">
                  {item.packSize}
                </div>
                <div className="flex-1">
                  <p className="font-display text-lg text-ink">{item.name}</p>
                  <p className="text-sm text-ink-faint">{item.packSize} pack · {formatINR(item.price)} each</p>
                </div>
                <div className="flex items-center gap-3 rounded-full border border-line px-2 py-1.5">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-ink/5"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-5 text-center text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-ink/5"
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <span className="w-24 text-right font-medium">
                  {formatINR(item.price * item.quantity)}
                </span>
                <button
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="cursor-pointer text-ink-faint hover:text-danger"
                >
                  <X size={18} />
                </button>
              </li>
            ))}
          </ul>

          <div className="h-fit rounded-3xl border border-line bg-paper p-7">
            <h2 className="font-display text-xl text-ink">Order Summary</h2>
            <div className="mt-5 flex items-center justify-between text-sm text-ink-soft">
              <span>Subtotal</span>
              <span>{formatINR(total)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-ink-soft">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4 font-display text-lg text-ink">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
            <Button href="/checkout" className="mt-6 w-full">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
