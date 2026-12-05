"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { pkProgramCategories, resolvePKCategory } from "@/data/pk/program-categories";

export interface ProjectCategorySummary {
  id: string;
  shortLabel: string;
  href: string;
  count: number;
}

function CategoryParamSync({
  onChange,
}: {
  onChange: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    onChange(category);
  }, [category, onChange]);

  return null;
}

export function ProjectsShell({
  totalCount,
  categories,
  rawCategories,
  children,
}: {
  totalCount: number;
  categories: ProjectCategorySummary[];
  rawCategories: string[];
  children: React.ReactNode;
}) {
  const [selectedCategoryQuery, setSelectedCategoryQuery] = useState<string | null>(null);

  const activeCategory = resolvePKCategory(selectedCategoryQuery);
  const normalizedRaw = selectedCategoryQuery
    ? selectedCategoryQuery.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")
    : null;

  const filterToken = activeCategory
    ? activeCategory.id
    : normalizedRaw && rawCategories.includes(normalizedRaw)
      ? normalizedRaw
      : selectedCategoryQuery
        ? "__no_match__"
        : null;

  const pageTitle = activeCategory
    ? `${activeCategory.label}`
    : selectedCategoryQuery
      ? `${selectedCategoryQuery} Programs`
      : "Our Projects & Field Programs";

  const matchCount = activeCategory
    ? categories.find((c) => c.id === activeCategory.id)?.count ?? 0
    : filterToken === "__no_match__"
      ? 0
      : totalCount;

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <Suspense fallback={null}>
        <CategoryParamSync onChange={setSelectedCategoryQuery} />
      </Suspense>

      {filterToken && (
        <style>{`[data-projects-grid] > article:not([data-cat-tokens~="${filterToken}"]) { display: none; }`}</style>
      )}

      {/* Page Hero Header */}
      <section className="relative py-16 sm:py-20 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-soft to-primary opacity-90" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(var(--color-accent)_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent-soft px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Active Initiatives in Pakistan</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
            {pageTitle}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Delivering 100% Zakat-eligible aid, marriage support, clean water, orphan care, and education directly to verified families in need across Pakistan.
          </p>

          <nav aria-label="Breadcrumb" className="pt-2">
            <ol className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>&bull;</li>
              <li>
                <Link
                  href="/projects"
                  prefetch={false}
                  className={!activeCategory ? "text-accent font-bold" : "hover:text-white transition-colors"}
                >
                  Projects
                </Link>
              </li>
              {activeCategory && (
                <>
                  <li>&bull;</li>
                  <li className="text-accent font-bold">{activeCategory.shortLabel}</li>
                </>
              )}
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pb-2">
          <Link
            href="/projects"
            prefetch={false}
            scroll={false}
            className={`inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
              !activeCategory && !selectedCategoryQuery
                ? "bg-accent text-white shadow-glow"
                : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
            }`}
          >
            All Projects ({totalCount})
          </Link>

          {categories.map((cat) => {
            const isActive = activeCategory?.id === cat.id;

            return (
              <Link
                key={cat.id}
                href={cat.href}
                prefetch={false}
                scroll={false}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? "bg-accent text-white shadow-glow"
                    : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-gray-100 text-muted"
                  }`}
                >
                  {cat.count}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Server-rendered Projects Grid */}
        {children}

        {/* Empty state when filter matches 0 */}
        {matchCount === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 space-y-4">
            <h3 className="text-xl font-bold text-primary">No projects found in this category</h3>
            <p className="text-sm text-muted">
              Please select another category or view all active projects.
            </p>
            <Link
              href="/projects"
              prefetch={false}
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-xs font-bold"
            >
              View All Projects
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export { pkProgramCategories };
