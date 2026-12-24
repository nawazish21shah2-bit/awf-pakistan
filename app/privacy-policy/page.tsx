import { Metadata } from "next";
import { PKPageHero } from "@/components/pk/layout/PKPageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AWF Pakistan collects, uses, protects, and retains personal information submitted through our contact, volunteer, newsletter, and donation inquiry forms.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Page Hero Header */}
      <PKPageHero
        badge="Legal & Compliance"
        title="Privacy Policy"
        description="How Arrahman Welfare Foundation Pakistan collects, protects, and handles personal data and donor information in accordance with applicable data privacy standards in Pakistan."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-6 text-muted text-sm sm:text-base leading-relaxed">
          <p className="text-xs text-muted">Last Updated: December 2026 &bull; Reg. No. PB-7811715682944788</p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">1. Information We Collect</h2>
          <p>
            When you submit our contact form, donation inquiry form, newsletter signup, or volunteer application, we collect the information you voluntarily provide—such as your name, email address, phone/WhatsApp number, location, donation reference, and message.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">2. How We Use Your Information</h2>
          <p>
            We use this information solely to respond to inquiries, confirm bank transfers and issue donor receipts, coordinate volunteer activities, send requested newsletter updates, and maintain internal accounting and compliance records.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">3. Sharing &amp; Data Protection</h2>
          <p>
            AWF Pakistan does not sell, rent, or trade donor or visitor personal information to third parties. Information may be stored using secure service providers (such as our database infrastructure) or disclosed where required by law or statutory audit.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">4. Browser Storage &amp; Third-Party Content</h2>
          <p>
            Our website uses basic browser storage for site preferences (such as language or display settings). Interactive third-party features—such as embedded maps on our Contact page—are only loaded when you choose to activate them and are subject to the respective provider&apos;s privacy policy.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">5. Your Choices &amp; Data Requests</h2>
          <p>
            You may request access to, correction of, or deletion of your personal contact details, or unsubscribe from updates at any time, by emailing{" "}
            <a href="mailto:info@arrahmanwelfare.org" className="text-accent font-semibold hover:underline">
              info@arrahmanwelfare.org
            </a>{" "}
            or contacting us on WhatsApp at +92 332 7240914.
          </p>
        </div>
      </main>
    </div>
  );
}
