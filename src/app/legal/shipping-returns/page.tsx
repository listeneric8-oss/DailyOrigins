import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Shipping & Returns | Daily Origins" };

export default function ShippingReturnsPage() {
  return (
    <LegalPage title="Shipping & Returns" updated="[DATE]">
      <h2>Shipping</h2>
      <p>
        We currently ship Off Sugar across India from {COMPANY.city}, {COMPANY.state}.
        Orders are dispatched within 1–2 business days of confirmation and typically
        arrive within 3–6 business days, depending on your location. Shipping
        charges, if any, are shown at checkout before payment.
      </p>

      <h2>Order Tracking</h2>
      <p>
        Once your order is dispatched, you&apos;ll receive tracking details at the
        email address provided at checkout.
      </p>

      <h2>Cancellations</h2>
      <p>
        Orders can be cancelled free of charge any time before they are dispatched.
        To cancel, email {COMPANY.supportEmail} with your order ID.
      </p>

      <h2>Returns</h2>
      <p>
        We accept returns of unopened, unused packs within 7 days of delivery. To
        start a return, contact {COMPANY.supportEmail} with your order ID and reason
        for return. Opened packs cannot be returned for food safety reasons, unless
        the product arrived damaged or defective.
      </p>

      <h2>Damaged or Incorrect Items</h2>
      <p>
        If your order arrives damaged, incorrect, or missing items, contact us
        within 48 hours of delivery with photos of the issue, and we&apos;ll arrange
        a replacement or refund at no cost to you.
      </p>

      <h2>Refunds</h2>
      <p>
        Approved refunds are processed to your original payment method within 5–7
        business days. Cash on Delivery order refunds are issued via bank transfer
        or UPI.
      </p>

      <h2>Contact</h2>
      <p>
        For any shipping or return questions, reach us at {COMPANY.supportEmail} or
        +91 00000 00000.
      </p>
    </LegalPage>
  );
}
