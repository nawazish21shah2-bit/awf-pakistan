import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Arrahman Welfare Foundation Pakistan",
  description:
    "Reach the Arrahman Welfare Foundation Pakistan office for donation verification, WhatsApp confirmation, project inquiries, and volunteer coordination.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
