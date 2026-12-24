import { Metadata } from "next";
import { PKPageHero } from "@/components/pk/layout/PKPageHero";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description:
    "Read the legal disclaimer for AWF Pakistan covering regulatory disclosures, non-profit status, informational accuracy, and external links.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function LegalDisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Page Hero Header */}
      <PKPageHero
        badge="Legal & Compliance"
        title="Legal Disclaimer"
        description="Regulatory disclosures regarding non-profit operations, tax receipt eligibility under FBR guidelines, and governance standards across Pakistan."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Disclaimer" },
        ]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-6 text-muted text-sm sm:text-base leading-relaxed">
          <p className="text-xs text-muted">Last Updated: December 2026 &bull; Reg. No. PB-7811715682944788</p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">1. General Information</h2>
          <p>
            The content published on this website by Arrahman Welfare Foundation Pakistan (AWF Pakistan) is provided for general informational and charitable awareness purposes. While we strive to keep project details, reports, and contact information accurate and current, we make no warranties of completeness or uninterrupted availability.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">2. Registration &amp; Regulatory Status</h2>
          <p>
            Arrahman Welfare Foundation Pakistan operates as a registered non-profit organization in Pakistan (Reg. No. PB-7811715682944788). Any references to tax receipts or statutory compliance are provided for general guidance only; donors should consult their tax advisor regarding personal or corporate deductibility under applicable laws.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">3. Program Figures &amp; Field Updates</h2>
          <p>
            Impact figures, beneficiary counts, and photographic updates represent reported operational outcomes across our active districts and may be updated as new field verifications and audits are finalized.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">4. External Links &amp; Partner Organizations</h2>
          <p>
            This website may link to external resources, social media profiles, or international partner entities such as AWF Canada. AWF Pakistan is not responsible for the content, privacy practices, or availability of third-party websites.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">5. Contact</h2>
          <p>
            For questions regarding this disclaimer, please email{" "}
            <a href="mailto:info@arrahmanwelfare.org" className="text-accent font-semibold hover:underline">
              info@arrahmanwelfare.org
            </a>{" "}
            or call +92 332 7240914.
          </p>
        </div>
      </main>
    </div>
  );
}
