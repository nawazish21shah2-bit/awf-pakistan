import { Suspense } from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Fraunces } from "next/font/google";
import { I18nProvider } from "@/lib/i18n/context";
import { PKHeader } from "@/components/pk/layout/PKHeader";
import { PKFooter } from "@/components/pk/layout/PKFooter";
// import { ColorCustomizer } from "@/components/pk/layout/ColorCustomizer";
import { PKOrganizationSchema } from "@/components/pk/seo/PKOrganizationSchema";
import { NavigationProgressBar } from "@/components/pk/layout/NavigationProgressBar";
import { getSiteUrl } from "@/lib/site-url";
import { getPKAnnouncement } from "@/lib/queries";
import "./globals.css";

const siteUrl = getSiteUrl();
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
const isValidGaId = /^G-[A-Z0-9]+$/i.test(gaId);

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AWF Pakistan — Arrahman Welfare Foundation Pakistan | Zakat & Relief",
    template: "%s — AWF Pakistan",
  },
  description: "AWF Pakistan (Arrahman Welfare Foundation Pakistan) is a registered welfare organization fighting poverty through Zakat-eligible food support, marriage kits, education scholarships, and clean water.",
  keywords: [
    "AWF Pakistan",
    "Arrahman Welfare Foundation Pakistan",
    "Charity in Pakistan",
    "Zakat Pakistan",
    "Sadaqah Pakistan",
    "New Beginnings Marriage Support",
    "Clean Water Pakistan",
    "Food Packages Pakistan",
    "Education Scholarships",
    "SECP Registered NGO"
  ],
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName: "AWF Pakistan — Arrahman Welfare Foundation Pakistan",
    title: "AWF Pakistan — Arrahman Welfare Foundation Pakistan | Delivering Hope & Dignity",
    description: "AWF Pakistan delivers Zakat-eligible humanitarian aid, food packages, student scholarships, and clean water across deserving districts in Pakistan.",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1376,
        height: 768,
        alt: "AWF Pakistan — Arrahman Welfare Foundation Pakistan | Solar Water Treatment & Community Aid",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AWF Pakistan — Arrahman Welfare Foundation Pakistan | Delivering Hope & Dignity",
    description: "AWF Pakistan delivers Zakat-eligible humanitarian aid, food packages, student scholarships, and clean water across deserving districts in Pakistan.",
    images: ["/opengraph-image.jpg"],
  },
  verification: {
    google: "O8q4DigpTOdmdD2YbrCNdW9wxSgSW9BnwCSZTd2PrdA",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialAnnouncement = await getPKAnnouncement();

  return (
    <html lang="en" dir="ltr" className={`${manrope.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        {isValidGaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
        <Suspense fallback={null}>
          <NavigationProgressBar />
        </Suspense>
        <PKOrganizationSchema />
        <I18nProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-primary"
          >
            Skip to content
          </a>
          <PKHeader initialAnnouncement={initialAnnouncement} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <PKFooter />
          {/* <ColorCustomizer /> */}
        </I18nProvider>
      </body>
    </html>
  );
}
