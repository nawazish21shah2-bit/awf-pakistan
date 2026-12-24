import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach the Arrahman Welfare Foundation Pakistan office for donation verification, WhatsApp confirmation, project inquiries, and volunteer coordination.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — AWF Pakistan",
    description:
      "Reach AWF Pakistan for donation verification, WhatsApp support, project inquiries, and volunteer coordination.",
    url: "/contact",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1376,
        height: 768,
        alt: "Contact AWF Pakistan",
      },
    ],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
