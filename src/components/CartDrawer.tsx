"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "@phosphor-icons/react";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { formatINR } from "@/lib/product";
import { useMounted } from "@/lib/use-mounted";
import { Button } from "./ui";
import { EASE_OUT } from "@/lib/motion";

export function CartDrawer() {
  const mounted = useMounted();
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  if (!mounted) return null;
  const total = cartTotal(items);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping cart"
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-xl">Your Cart</h2>
              <button
                onClick={close}
                aria-label="Close cart"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-ink/5"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-ink-soft">
                  <ShoppingBag size={40} weight="light" className="mb-4 text-ink-faint" />
                  <p>Your cart is empty.</p>
                  <Button href="/product" onClick={close} className="mt-5" variant="dark">
                    Shop Off Sugar
                  </Button>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 border-b border-line pb-5">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-forest-tint text-forest font-display text-xs">
                        {item.packSize}
                      </div>
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium text-ink">{item.name}</p>
                            <p className="text-xs text-ink-faint">{item.packSize} pack</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="cursor-pointer text-ink-faint hover:text-danger"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 rounded-full border border-line px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-ink/5"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-4 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-ink/5"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-medium">{formatINR(item.price * item.quantity)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line px-6 py-6">
                <div className="mb-4 flex items-center justify-between text-sm text-ink-soft">
                  <span>Subtotal</span>
                  <span className="font-display text-lg text-ink">{formatINR(total)}</span>
                </div>
                <Button href="/checkout" onClick={close} className="w-full">
                  Checkout
                </Button>
                <p className="mt-3 text-center text-xs text-ink-faint">
                  Shipping &amp; taxes calculated at checkout.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
