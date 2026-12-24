import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Folder, Heart, ArrowRight, CheckCircle2 } from "lucide-react";
import { getPKPrograms } from "@/lib/queries";
import { resolveProjectImage } from "@/lib/images";
import { pkProgramCategories } from "@/data/pk/program-categories";
import { ProjectsShell } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects & Field Initiatives",
  description:
    "Explore Zakat-eligible humanitarian and welfare initiatives active across Pakistan, verified and delivered transparently on the ground.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Our Projects & Field Initiatives — AWF Pakistan",
    description:
      "Explore Zakat-eligible food aid, clean water, education, and welfare initiatives active across Pakistan.",
    url: "/projects",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1376,
        height: 768,
        alt: "AWF Pakistan Projects & Field Initiatives",
      },
    ],
  },
};

export const revalidate = 60;

function toToken(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default async function ProjectsPage() {
  const allProjects = await getPKPrograms();

  const categories = pkProgramCategories.map((cat) => ({
    id: cat.id,
    shortLabel: cat.shortLabel,
    href: cat.href,
    count: allProjects.filter((p) => {
      const catLower = (p.category || "").toLowerCase();
      return (
        cat.dbCategories.some((db) => db.toLowerCase() === catLower) ||
        cat.programSlugs.includes(p.slug)
      );
    }).length,
  }));

  const rawCategories = Array.from(
    new Set(allProjects.map((p) => (p.category ? toToken(p.category) : "")).filter(Boolean))
  );

  return (
    <ProjectsShell
      totalCount={allProjects.length}
      categories={categories}
      rawCategories={rawCategories}
    >
      {allProjects.length > 0 ? (
        <div
          data-projects-grid=""
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {allProjects.map((project) => {
            const summaryText = Array.isArray(project.summary)
              ? project.summary[0]
              : typeof project.summary === "string"
                ? project.summary
                : "";

            const body = project.body as Record<string, unknown> | undefined;
            const statusBadge =
              (typeof body?.status_badge === "string" && body.status_badge) ||
              "Active Initiative";
            const coverImage = resolveProjectImage(
              project.image_url || project.featured_image_url,
              project.slug,
              project.category
            );

            const catLower = (project.category || "").toLowerCase();
            const matchingCatIds = pkProgramCategories
              .filter(
                (cat) =>
                  cat.dbCategories.some((db) => db.toLowerCase() === catLower) ||
                  cat.programSlugs.includes(project.slug)
              )
              .map((c) => c.id);
            const rawToken = project.category ? toToken(project.category) : "";
            const catTokens = Array.from(
              new Set([...matchingCatIds, ...(rawToken ? [rawToken] : [])])
            ).join(" ");

            return (
              <article
                key={project.slug}
                data-cat-tokens={catTokens}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-soft hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                  <Link href={`/projects/${project.slug}`} className="block w-full h-full">
                    <Image
                      src={coverImage}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </Link>

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="bg-primary/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {statusBadge}
                    </span>
                    <span className="bg-accent/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Zakat</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-wider">
                      <Folder className="w-3.5 h-3.5" />
                      <span>{project.category || "Social Welfare"}</span>
                    </div>

                    <h2 className="font-display font-bold text-xl text-primary leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>

                    <p className="text-sm text-muted leading-relaxed line-clamp-3">
                      {summaryText}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-primary font-bold text-xs py-2.5 px-3 rounded-full transition-colors text-center"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/donate?project=${project.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-deep text-white font-bold text-xs py-2.5 px-3 rounded-full shadow-sm transition-all hover:scale-[1.02] active:scale-95 text-center"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      <span>Donate Now</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
    </ProjectsShell>
  );
}
