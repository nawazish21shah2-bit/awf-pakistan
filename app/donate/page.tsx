import type { Metadata } from "next";
import { PKPageHero } from "@/components/pk/layout/PKPageHero";
import { DonatePortal } from "./DonatePortal";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Zakat-eligible marriage kits, ration packages, student scholarships, and clean drinking water across Pakistan via verified bank transfer or WhatsApp.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Donate — AWF Pakistan",
    description:
      "Support Zakat-eligible food packages, clean water, education, and marriage kits across Pakistan via verified bank transfer or WhatsApp.",
    url: "/donate",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1376,
        height: 768,
        alt: "Donate to AWF Pakistan",
      },
    ],
  },
};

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
