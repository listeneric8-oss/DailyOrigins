"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react";
import { PRODUCT, formatINR } from "@/lib/product";
import { useCartStore } from "@/lib/cart-store";
import { QuantitySelector } from "./QuantitySelector";
import { Button } from "./ui";

export function ProductPurchasePanel() {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const close = useCartStore((s) => s.close);
  const router = useRouter();

  const item = {
    id: PRODUCT.id,
    name: PRODUCT.name,
    price: PRODUCT.price,
    packSize: PRODUCT.packSize,
  };

  return (
    <div className="rounded-3xl border border-line bg-paper p-7">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl text-ink">{formatINR(PRODUCT.price)}</span>
        <span className="text-sm text-ink-faint">/ {PRODUCT.packSize} pack</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-ink-soft">
        <li className="flex items-center gap-2">
          <CheckCircle size={16} className="text-forest" weight="fill" /> Ships across India in 3–6 business days
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle size={16} className="text-forest" weight="fill" /> 7-day return if unopened
        </li>
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <span className="text-sm font-medium text-ink-soft">Quantity</span>
        <QuantitySelector value={quantity} onChange={setQuantity} />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button
          variant="outline"
          onClick={() => addItem(item, quantity)}
        >
          Add to Cart
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            addItem(item, quantity);
            close();
            router.push("/checkout");
          }}
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
}
