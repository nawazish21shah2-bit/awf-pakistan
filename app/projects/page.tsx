import type { Metadata } from "next";
import { getPKPrograms } from "@/lib/queries";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects & Field Initiatives | AWF Pakistan",
  description:
    "Explore Zakat-eligible humanitarian and welfare initiatives active across Pakistan, verified and delivered transparently on the ground.",
  alternates: {
    canonical: "/projects",
  },
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const allProjects = await getPKPrograms();
  return <ProjectsClient projects={allProjects} />;
}
