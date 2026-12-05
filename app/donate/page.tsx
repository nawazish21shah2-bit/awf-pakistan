import { PKPageHero } from "@/components/pk/layout/PKPageHero";
import { DonatePortal } from "./DonatePortal";

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <PKPageHero
        badge="Direct Humanitarian Giving"
        title="Donate to AWF Pakistan"
        description="Support Zakat-eligible marriage kits, ration packages, student scholarships, and clean drinking water across Pakistan."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />
      <DonatePortal />
    </div>
  );
}
