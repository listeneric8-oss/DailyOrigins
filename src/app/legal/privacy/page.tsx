import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Privacy Policy | Daily Origins" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[DATE]">
      <p>
        This Privacy Policy explains how <strong>{COMPANY.legalName}</strong>{" "}
        (&quot;Daily Origins&quot;) collects, uses, and protects your information
        when you use this website or place an order.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        When you place an order or contact us, we collect your name, email address,
        phone number, and shipping address. We do not collect or store your card,
        UPI, or bank details — payments are processed directly by our payment
        partner, Razorpay, under its own security and privacy standards.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>
        We use your information to process and ship orders, respond to enquiries,
        and send order-related communication. We do not sell your personal
        information to third parties.
      </p>

      <h2>3. Third-Party Services</h2>
      <p>
        We use Razorpay to process payments. When you complete a payment, your
        payment information is submitted directly to Razorpay and is governed by
        Razorpay&apos;s own privacy policy.
      </p>

      <h2>4. Data Security</h2>
      <p>
        We take reasonable technical and organizational measures to protect your
        personal information against unauthorized access, alteration, or
        disclosure.
      </p>

      <h2>5. Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data
        by emailing {COMPANY.supportEmail}.
      </p>

      <h2>6. Cookies</h2>
      <p>
        This website may use essential cookies required for cart and checkout
        functionality. We do not currently use third-party advertising or tracking
        cookies.
      </p>

      <h2>7. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted
        on this page with an updated revision date.
      </p>

      <h2>8. Contact</h2>
      <p>Questions about this policy can be sent to {COMPANY.supportEmail}.</p>
    </LegalPage>
  );
}
