import { getSiteUrl } from "@/lib/site-url";
import { pkSite } from "@/data/pk/site";

export function PKOrganizationSchema() {
  const siteUrl = getSiteUrl();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Arrahman Welfare Foundation Pakistan",
    "alternateName": ["AWF Pakistan", "Arrahman Welfare Foundation"],
    "url": siteUrl,
    "logo": `${siteUrl}/images/awf-logo.png`,
    "description": "AWF Pakistan (Arrahman Welfare Foundation Pakistan) is a registered welfare organization in Pakistan (Reg. No. PB-7811715682944788) providing Zakat-eligible food aid, educational scholarships, marriage support, and clean water.",
    "identifier": "PB-7811715682944788",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "7-EIDGAH MARKET, KETCHEHRI ROAD",
      "addressLocality": pkSite.city,
      "addressRegion": `${pkSite.district}, ${pkSite.province}`,
      "addressCountry": "PK"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "info@arrahmanwelfare.org",
      "telephone": pkSite.phone,
      "contactType": "donor support",
      "availableLanguage": ["English", "Urdu"]
    },
    "sameAs": [
      "https://www.facebook.com/share/18oiZKSqE1/",
      "https://www.instagram.com/_awfca_/",
      "https://www.youtube.com/@ArrahmanWelfareFoundation"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "AWF Pakistan",
    "alternateName": ["Arrahman Welfare Foundation Pakistan", "Arrahman Welfare Foundation"],
    "url": siteUrl
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
