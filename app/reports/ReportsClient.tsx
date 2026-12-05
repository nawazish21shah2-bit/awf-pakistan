"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FileText } from "lucide-react";

export interface ReportYearOption {
  year: string;
  count: number;
}

function YearParamSync({
  onChange,
}: {
  onChange: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const searchParams = useSearchParams();
  const year = searchParams.get("year");

  useEffect(() => {
    onChange(year);
  }, [year, onChange]);

  return null;
}

export function ReportsFilterSection({
  totalCount,
  years,
  children,
}: {
  totalCount: number;
  years: ReportYearOption[];
  children: React.ReactNode;
}) {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const matchedYear = selectedYear ? years.find((y) => y.year === selectedYear) : null;
  const shownCount = selectedYear ? (matchedYear ? matchedYear.count : 0) : totalCount;
  const safeYear = selectedYear ? selectedYear.replace(/[^a-zA-Z0-9_-]/g, "") : null;

  return (
    <>
      <Suspense fallback={null}>
        <YearParamSync onChange={setSelectedYear} />
      </Suspense>

      {selectedYear && (
        <style>{`[data-reports-grid] > article:not([data-report-year="${safeYear}"]) { display: none; }`}</style>
      )}

      {/* Year Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted mr-1">
            Filter By Year:
          </span>
          <Link
            href="/reports"
            prefetch={false}
            scroll={false}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              !selectedYear
                ? "bg-accent text-white shadow-sm"
                : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
            }`}
          >
            All Years ({totalCount})
          </Link>

          {years.map((item) => {
            const isActive = selectedYear === item.year;
            return (
              <Link
                key={item.year}
                href={`/reports?year=${item.year}`}
                prefetch={false}
                scroll={false}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? "bg-accent text-white shadow-sm"
                    : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
                }`}
              >
                <span>{item.year}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-gray-100 text-muted"
                  }`}
                >
                  {item.count}
                </span>
              </Link>
            );
          })}
        </div>

        <span className="text-xs text-muted font-medium">
          Showing {shownCount} published document{shownCount > 1 ? "s" : ""}
        </span>
      </div>

      {/* Server-rendered Reports Grid */}
      {children}

      {shownCount === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 space-y-4">
          <FileText className="w-12 h-12 text-accent/50 mx-auto" />
          <h3 className="text-xl font-bold text-primary">
            No reports found for {selectedYear}
          </h3>
          <p className="text-sm text-muted">
            Please select another year or view all published reports.
          </p>
          <Link
            href="/reports"
            prefetch={false}
            className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-xs font-bold"
          >
            View All Reports
          </Link>
        </div>
      )}
    </>
  );
}
