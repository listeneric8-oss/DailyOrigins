import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Terms of Service | Daily Origins" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="[DATE]">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of the Daily
        Origins website and your purchase of products, including Off Sugar, sold by{" "}
        <strong>{COMPANY.legalName}</strong> (&quot;we&quot;, &quot;us&quot;,
        &quot;Daily Origins&quot;). By using this site or placing an order, you agree
        to these Terms.
      </p>

      <h2>1. Products &amp; Pricing</h2>
      <p>
        All prices are listed in Indian Rupees (INR) and are inclusive of applicable
        taxes unless stated otherwise. We reserve the right to change prices,
        descriptions, or discontinue products at any time without prior notice.
      </p>

      <h2>2. Orders &amp; Payment</h2>
      <p>
        Orders are processed once payment is confirmed via our payment partner,
        Razorpay, or upon confirmation of a Cash on Delivery order where offered. We
        reserve the right to refuse or cancel any order at our discretion, including
        in cases of suspected fraud or pricing errors.
      </p>

      <h2>3. Shipping &amp; Returns</h2>
      <p>
        Shipping timelines and our return policy are detailed on our{" "}
        <a href="/legal/shipping-returns" className="text-forest underline">
          Shipping &amp; Returns
        </a>{" "}
        page, which forms part of these Terms.
      </p>

      <h2>4. Health &amp; Usage Disclaimer</h2>
      <p>
        Information on this website about ingredients, nutrition, or suitability for
        specific diets (including diabetic or ketogenic diets) is provided for
        general informational purposes only and does not constitute medical advice.
        Please consult a qualified healthcare professional before making dietary
        changes related to a medical condition.
      </p>

      <h2>5. Intellectual Property</h2>
      <p>
        All content on this website — including text, graphics, logos, and product
        packaging design — is the property of {COMPANY.legalName} and may not be
        reproduced without written permission.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, {COMPANY.legalName} shall not be
        liable for any indirect, incidental, or consequential damages arising from
        the use of our products or website.
      </p>

      <h2>7. Governing Law</h2>
      <p>
        These Terms are governed by the laws of India. Any disputes shall be subject
        to the exclusive jurisdiction of the courts of{" "}
        <strong>
          {COMPANY.city}, {COMPANY.state}
        </strong>
        .
      </p>

      <h2>8. Grievance Officer</h2>
      <p>
        In accordance with applicable Indian law, the details of our Grievance
        Officer are: <strong>[NAME]</strong>, <strong>{COMPANY.supportEmail}</strong>,{" "}
        <strong>{COMPANY.addressLine}</strong>.
      </p>

      <h2>9. Contact</h2>
      <p>For questions about these Terms, contact us at {COMPANY.supportEmail}.</p>
    </LegalPage>
  );
}
