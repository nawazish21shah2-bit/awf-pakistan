import { Metadata } from "next";
import { PKPageHero } from "@/components/pk/layout/PKPageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing the use of AWF Pakistan's website, content, donor inquiries, volunteer submissions, and online services.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Page Hero Header */}
      <PKPageHero
        badge="Legal & Compliance"
        title="Terms & Conditions"
        description="Terms and conditions governing the use of Arrahman Welfare Foundation Pakistan's services, digital portals, and donor programs in compliance with Pakistan law and SECP regulations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-6 text-muted text-sm sm:text-base leading-relaxed">
          <p className="text-xs text-muted">Last Updated: December 2026 &bull; Reg. No. PB-7811715682944788</p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Arrahman Welfare Foundation Pakistan (AWF Pakistan) website at www.arrahmanwelfare.org, you agree to comply with these Terms &amp; Conditions and all applicable laws of Pakistan.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">2. Acceptable Use</h2>
          <p>
            You agree to use this website only for lawful purposes—such as learning about our welfare programs, submitting genuine inquiries, applying to volunteer, or making charitable donations. Automated abuse, spam submissions, or attempts to interfere with website security are prohibited.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">3. Intellectual Property</h2>
          <p>
            All text, logos, reports, photographs, and design elements published on this website belong to AWF Pakistan or are used with permission. You may not republish, alter, or use our brand identity or media for commercial or misleading fundraising purposes without written consent.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">4. Donations &amp; Third-Party Services</h2>
          <p>
            All donations are governed by our Donation Policy. Where our website links to external banking portals, messaging platforms (such as WhatsApp), or partner sites, your use of those services is subject to their own terms.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">5. Changes to These Terms &amp; Governing Law</h2>
          <p>
            AWF Pakistan may update these terms from time to time by posting the revised version on this page. These terms are governed by the laws of Pakistan. For questions, contact{" "}
            <a href="mailto:info@arrahmanwelfare.org" className="text-accent font-semibold hover:underline">
              info@arrahmanwelfare.org
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
