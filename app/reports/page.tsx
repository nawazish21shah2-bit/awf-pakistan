import type { Metadata } from "next";
import { getPKReports } from "@/lib/queries";
import { ReportsClient } from "./ReportsClient";

export const metadata: Metadata = {
  title: "Reports, Financial Audits & Governance | AWF Pakistan",
  description:
    "Official annual reports, statutory financial statements, and project impact evaluations for Arrahman Welfare Foundation Pakistan.",
  alternates: {
    canonical: "/reports",
  },
};

export const revalidate = 60;

export default async function ReportsPage() {
  const reports = await getPKReports();
  return <ReportsClient reports={reports} />;
}
