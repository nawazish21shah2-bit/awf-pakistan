import type { Metadata } from "next";
import { PKHeroSlider } from "@/components/pk/home/PKHeroSlider";
import { PKImpactStats } from "@/components/pk/home/PKImpactStats";
import { PKProgramsSection } from "@/components/pk/home/PKProgramsSection";
import { PKInternationalBridge } from "@/components/pk/home/PKInternationalBridge";
import { PKHomeAbout } from "@/components/pk/home/PKHomeAbout";
import { PKWhyChooseUs } from "@/components/pk/home/PKWhyChooseUs";
import { PKHomeBlog } from "@/components/pk/home/PKHomeBlog";
import { PKTestimonials } from "@/components/pk/home/PKTestimonials";
import { PKHomeFaqs } from "@/components/pk/home/PKHomeFaqs";
import { PKDonationBanner } from "@/components/pk/home/PKDonationBanner";
import {
  getPKImpactStats,
  getPKPrograms,
  getPKPosts,
  getPKFaqs,
} from "@/lib/queries";

export const revalidate = 60; // ISR 60 seconds

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const [stats, programs, posts, faqs] = await Promise.all([
    getPKImpactStats(),
    getPKPrograms(),
    getPKPosts(),
    getPKFaqs(),
  ]);

  return (
    <div className="bg-[#fafbfc] min-h-screen">
      {/* 1. Dynamic Hero Slider */}
      <PKHeroSlider />

      {/* 2. Elevated Field Impact Stats Strip */}
      <PKImpactStats stats={stats} />

      {/* 3. About Us Section */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 850px" }}>
        <PKHomeAbout />
      </div>

      {/* 4. Four Core Governance & Trust Pillars */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 800px" }}>
        <PKWhyChooseUs />
      </div>

      {/* 5. Social Welfare & Community Support Programs */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 1200px" }}>
        <PKProgramsSection programs={programs} />
      </div>

      {/* 6. International Bridge of Hope */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 650px" }}>
        <PKInternationalBridge />
      </div>

      {/* 7. Stories of Hope & Ground Field Dispatches */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 900px" }}>
        <PKHomeBlog posts={posts} />
      </div>

      {/* 8. Verified Beneficiary & Donor Testimonials */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 480px" }}>
        <PKTestimonials />
      </div>

      {/* 9. Top FAQs & Accordion */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 700px" }}>
        <PKHomeFaqs faqs={faqs} />
      </div>

      {/* 10. High-Conversion Zakat & Direct Giving CTA Banner */}
      <div className="cv-section" style={{ containIntrinsicSize: "auto 450px" }}>
        <PKDonationBanner />
      </div>
    </div>
  );
}
