"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles, BookOpen } from "lucide-react";

export interface BlogTagOption {
  tag: string;
  token: string;
  count: number;
}

function TagParamSync({
  onChange,
}: {
  onChange: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag");

  useEffect(() => {
    onChange(tag);
  }, [tag, onChange]);

  return null;
}

export function BlogShell({
  totalCount,
  tags,
  children,
}: {
  totalCount: number;
  tags: BlogTagOption[];
  children: React.ReactNode;
}) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const matchedTag = selectedTag
    ? tags.find((t) => t.tag.toLowerCase() === selectedTag.toLowerCase())
    : null;

  const filterToken = selectedTag
    ? matchedTag
      ? matchedTag.token
      : "__no_match__"
    : null;

  const matchCount = selectedTag ? (matchedTag ? matchedTag.count : 0) : totalCount;

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <Suspense fallback={null}>
        <TagParamSync onChange={setSelectedTag} />
      </Suspense>

      {filterToken && (
        <style>{`[data-blog-list] article[data-tag-tokens]:not([data-tag-tokens~="${filterToken}"]) { display: none; }`}</style>
      )}

      {/* Hero Header */}
      <section className="relative py-16 sm:py-24 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#222d42] to-primary opacity-95" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(var(--color-accent)_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent-soft px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Field Dispatches &amp; Community Voices</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
            {selectedTag ? `Stories in "${selectedTag}"` : "Stories of Impact & Field Updates"}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Follow our ground relief campaigns, emergency responses, and stories of real families whose lives were transformed across Pakistan.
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
                  href="/blog"
                  prefetch={false}
                  className={!selectedTag ? "text-accent font-bold" : "hover:text-white transition-colors"}
                >
                  Field Stories
                </Link>
              </li>
              {selectedTag && (
                <>
                  <li>&bull;</li>
                  <li className="text-accent font-bold">{selectedTag}</li>
                </>
              )}
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Tag Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
          <Link
            href="/blog"
            prefetch={false}
            scroll={false}
            className={`inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
              !selectedTag
                ? "bg-accent text-white shadow-glow"
                : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
            }`}
          >
            All Stories ({totalCount})
          </Link>

          {tags.map((item) => {
            const isActive = selectedTag?.toLowerCase() === item.tag.toLowerCase();

            return (
              <Link
                key={item.tag}
                href={`/blog?tag=${encodeURIComponent(item.tag)}`}
                prefetch={false}
                scroll={false}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? "bg-accent text-white shadow-glow"
                    : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
                }`}
              >
                <span>{item.tag}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-gray-100 text-muted"
                  }`}
                >
                  {item.count}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Server-rendered Articles */}
        <div data-blog-list="" className="space-y-12">
          {children}
        </div>

        {matchCount === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 space-y-4">
            <BookOpen className="w-12 h-12 text-accent/50 mx-auto" />
            <h3 className="text-xl font-bold text-primary">No stories found</h3>
            <p className="text-sm text-muted">
              No dispatches found under this filter. View all published articles.
            </p>
            <Link
              href="/blog"
              prefetch={false}
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-sm"
            >
              View All Stories
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
