import { Metadata } from "next";
import { PKPageHero } from "@/components/pk/layout/PKPageHero";

export const metadata: Metadata = {
  title: "Donation Policy",
  description:
    "Learn how AWF Pakistan handles Zakat, Sadaqah, and general donations, including fund segregation, bank transfer verification, receipts, and refund inquiries.",
  alternates: {
    canonical: "/donation-policy",
  },
};

export default function DonationPolicyPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Page Hero Header */}
      <PKPageHero
        badge="Legal & Compliance"
        title="Donation Policy"
        description="Our strict governance rules for Zakat, Sadaqah, and general welfare donations, ensuring 100% allocation to designated humanitarian programs without unauthorized administrative deductions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donation Policy" },
        ]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-6 text-muted text-sm sm:text-base leading-relaxed">
          <p className="text-xs text-muted">Last Updated: December 2026 &bull; Reg. No. PB-7811715682944788</p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">1. Authorized Donation Channels</h2>
          <p>
            Donations to AWF Pakistan are accepted through our official Meezan Bank Limited account (Account Title: Arrahman Welfare Foundation) listed on our Donate page, or coordinated directly via our verified donor helpline on WhatsApp (+92 332 7240914). Donors should always verify account details on our official website before transferring funds.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">2. Zakat Segregation &amp; Tamleek Compliance</h2>
          <p>
            Zakat contributions are tracked separately from general Sadaqah and operational funds. Under scholar-supervised guidelines, Zakat funds are distributed directly to verified eligible (Mustahiq) recipients in accordance with Tamleek principles without diverting them toward general administration.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">3. Allocation of General &amp; Project-Specific Funds</h2>
          <p>
            Where donors designate a contribution to a specific initiative (such as food rations, clean water, scholarships, or New Beginnings marriage kits), we allocate funds accordingly. If a specific campaign reaches its target or circumstances require urgent reallocation, surplus general donations may be directed to similar high-need humanitarian programs.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">4. Receipts &amp; Confirmation</h2>
          <p>
            After making a bank transfer, donors may share their transaction reference via our donation inquiry form or WhatsApp helpline to receive confirmation and an acknowledgment receipt.
          </p>

          <h2 className="text-xl font-display font-bold text-primary pt-2">5. Refunds &amp; Transfer Errors</h2>
          <p>
            Because donations are committed rapidly to active relief operations, contributions are generally non-refundable. If you made a duplicate or erroneous transfer, contact{" "}
            <a href="mailto:info@arrahmanwelfare.org" className="text-accent font-semibold hover:underline">
              info@arrahmanwelfare.org
            </a>{" "}
            within 7 days with your transaction reference so our team can review your request.
          </p>
        </div>
      </main>
    </div>
  );
}
