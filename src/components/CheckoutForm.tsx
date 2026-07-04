"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { formatINR } from "@/lib/product";
import { useMounted } from "@/lib/use-mounted";
import { Button } from "./ui";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function CheckoutForm() {
  const mounted = useMounted();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const router = useRouter();

  useEffect(() => {
    if (mounted && items.length === 0) {
      router.replace("/cart");
    }
  }, [mounted, items.length, router]);

  if (!mounted || items.length === 0) return null;

  const total = cartTotal(items);
  const quantity = items.reduce((sum, i) => sum + i.quantity, 0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, quantity }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Something went wrong.");

      if (result.mode === "cod") {
        clear();
        router.push(`/checkout/success?order=${result.orderId}`);
        return;
      }

      if (typeof window.Razorpay === "undefined") {
        throw new Error("Payment gateway failed to load. Please refresh and try again.");
      }

      const rzp = new window.Razorpay({
        key: result.keyId,
        amount: result.amount,
        currency: result.currency,
        name: "Daily Origins",
        description: "Off Sugar — Monk Fruit Sweetener",
        order_id: result.razorpayOrderId,
        prefill: { name: result.name, email: result.email, contact: result.phone },
        theme: { color: "#3c6b28" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: result.orderId, ...response }),
          });
          if (verifyRes.ok) {
            clear();
            router.push(`/checkout/success?order=${result.orderId}`);
          } else {
            setError("Payment verification failed. Please contact support.");
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <form onSubmit={handleSubmit} className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl text-ink">Contact</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field id="name" name="name" label="Full Name" required />
              <Field id="email" name="email" label="Email" type="email" required />
            </div>
            <div className="mt-4">
              <Field id="phone" name="phone" label="Phone (10-digit)" type="tel" pattern="[6-9][0-9]{9}" required />
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl text-ink">Shipping Address</h2>
            <div className="mt-4 space-y-4">
              <Field id="addressLine1" name="addressLine1" label="Address Line 1" required />
              <Field id="addressLine2" name="addressLine2" label="Address Line 2 (optional)" />
              <div className="grid gap-4 sm:grid-cols-3">
                <Field id="city" name="city" label="City" required />
                <Field id="state" name="state" label="State" required />
                <Field id="pincode" name="pincode" label="Pincode" pattern="[1-9][0-9]{5}" required />
              </div>
            </div>
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
            {submitting ? "Processing…" : `Pay ${formatINR(total)}`}
          </Button>
        </div>

        <div className="h-fit rounded-3xl border border-line bg-paper p-7">
          <h2 className="font-display text-xl text-ink">Order Summary</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between text-ink-soft">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium text-ink">{formatINR(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 font-display text-lg text-ink">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
          <p className="mt-4 text-xs text-ink-faint">
            Secure payment powered by Razorpay. We never store your card details.
          </p>
        </div>
      </form>
    </>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  required,
  pattern,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  pattern?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        pattern={pattern}
        className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-forest"
      />
    </div>
  );
}
