import { cache } from "react";
import { unstable_cache } from "next/cache";
import { supabase } from "./supabase";
import type {
  Program,
  AchievementCounter,
  TeamMember,
  FaqItem,
  FaqCategory,
  Report,
  Post,
} from "@/types/cms";
import { pkFaqs } from "@/data/pk/faqs";
import { fallbackImpactStats } from "@/data/pk/home";
import {
  fallbackPKPrograms,
  fallbackPKPosts,
  fallbackPKReports,
  fallbackPKTeam,
} from "@/data/pk/fallback-data";
import { PK_SITE_ID, CA_SITE_ID } from "./constants";
export { PK_SITE_ID, CA_SITE_ID };

const REVALIDATE_SECONDS = 60;

const PROGRAM_LIST_COLS =
  "id,site_id,override_of_id,slug,category,title,image_url,featured_image_url,summary,sort_order,status_badge:body->>status_badge";
const PROGRAM_DETAIL_COLS =
  "id,site_id,override_of_id,slug,category,title,image_url,featured_image_url,summary,body,sort_order";
const PROGRAM_RELATED_COLS =
  "id,site_id,override_of_id,slug,category,title,image_url,featured_image_url,sort_order";
const PROGRAM_SLUGS_COLS = "id,site_id,override_of_id,slug,sort_order";

const COUNTER_COLS =
  "id,site_id,override_of_id,key,label,value,prefix,suffix,description,sort_order";
const TEAM_COLS =
  "id,site_id,override_of_id,slug,name,role,bio,image_url,sort_order";
const FAQ_CAT_COLS = "id,site_id,override_of_id,label,sort_order";
const FAQ_ITEM_COLS =
  "id,site_id,override_of_id,category_id,question,answer,placement,sort_order";
const REPORT_COLS =
  "id,site_id,override_of_id,year,report_type,title,cover_image_url,pdf_url,external_url,description,sort_order";

const POST_LIST_COLS =
  "id,site_id,override_of_id,slug,title,excerpt,published_at,image_url,tags,sort_order,body_tags:body->tags";
const POST_DETAIL_COLS =
  "id,site_id,override_of_id,slug,title,excerpt,published_at,image_url,body,tags,sort_order";
const POST_RELATED_COLS =
  "id,site_id,override_of_id,slug,title,published_at,image_url,sort_order";
const POST_SITEMAP_COLS =
  "id,site_id,override_of_id,slug,published_at,sort_order";

/**
 * Helper to resolve records with site overrides.
 * Populates base shared records (site_id = null) and overrides or supplements with site-specific records (site_id = PK_SITE_ID).
 */
function resolveOverrides<
  T extends {
    id: string;
    slug?: string;
    site_id: string | null;
    override_of_id?: string | null;
    sort_order?: number;
  },
>(items: T[], siteId: string): T[] {
  const map = new Map<string, T>();

  for (const item of items) {
    const key = item.slug || item.id;
    if (item.site_id !== siteId) {
      map.set(key, item);
    }
  }

  for (const item of items) {
    if (item.site_id === siteId) {
      if (item.override_of_id) {
        map.delete(item.override_of_id);
      }
      const key = item.slug || item.id;
      map.set(key, item);
    }
  }

  const result = Array.from(map.values());
  return result.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
}

type ProgramListRow = Omit<Program, "body"> & { status_badge?: string | null };
type PostListRow = Omit<Post, "body"> & { body_tags?: string[] | null };

const fetchPKProgramsCached = unstable_cache(
  async (): Promise<Program[]> => {
    try {
      const { data, error } = await supabase
        .from("programs")
        .select(PROGRAM_LIST_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) {
        if (error) console.warn("[getPKPrograms] Notice:", error.message);
        return fallbackPKPrograms;
      }

      const mapped = (data as unknown as ProgramListRow[]).map((row) => ({
        ...row,
        body: row.status_badge ? { status_badge: row.status_badge } : undefined,
      })) as Program[];

      const resolved = resolveOverrides<Program>(mapped, PK_SITE_ID);
      return resolved.length > 0 ? resolved : fallbackPKPrograms;
    } catch (err) {
      console.warn("[getPKPrograms] Exception, using fallback:", err);
      return fallbackPKPrograms;
    }
  },
  ["pk-programs", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKPrograms = cache(fetchPKProgramsCached);

const fetchPKProgramSlugsCached = unstable_cache(
  async (): Promise<Array<{ slug: string }>> => {
    try {
      const { data, error } = await supabase
        .from("programs")
        .select(PROGRAM_SLUGS_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return fallbackPKPrograms.map((p) => ({ slug: p.slug }));
      }

      const resolved = resolveOverrides(
        data as Array<{
          id: string;
          slug: string;
          site_id: string | null;
          override_of_id?: string | null;
          sort_order?: number;
        }>,
        PK_SITE_ID
      );
      return resolved.length > 0
        ? resolved.map((p) => ({ slug: p.slug }))
        : fallbackPKPrograms.map((p) => ({ slug: p.slug }));
    } catch {
      return fallbackPKPrograms.map((p) => ({ slug: p.slug }));
    }
  },
  ["pk-program-slugs", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKProgramSlugs = cache(fetchPKProgramSlugsCached);

const fetchPKProgramBySlugCached = unstable_cache(
  async (slug: string): Promise<Program | null> => {
    try {
      const { data, error } = await supabase
        .from("programs")
        .select(PROGRAM_DETAIL_COLS)
        .eq("slug", slug)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null);

      if (!error && data && data.length > 0) {
        const resolved = resolveOverrides<Program>(data as Program[], PK_SITE_ID);
        if (resolved[0]) return resolved[0];
      }

      return fallbackPKPrograms.find((p) => p.slug === slug) || null;
    } catch (err) {
      console.warn("[getPKProgramBySlug] Error:", err);
      return fallbackPKPrograms.find((p) => p.slug === slug) || null;
    }
  },
  ["pk-program-by-slug", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKProgramBySlug = cache(fetchPKProgramBySlugCached);

const fetchPKRelatedProgramPoolCached = unstable_cache(
  async (): Promise<Program[]> => {
    try {
      const { data, error } = await supabase
        .from("programs")
        .select(PROGRAM_RELATED_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        const resolved = resolveOverrides<Program>(data as Program[], PK_SITE_ID);
        if (resolved.length > 0) return resolved;
      }
      return fallbackPKPrograms;
    } catch {
      return fallbackPKPrograms;
    }
  },
  ["pk-related-program-pool", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKRelatedProgramPool = cache(fetchPKRelatedProgramPoolCached);

export function selectRelatedPKPrograms(
  pool: Program[],
  currentSlug: string,
  category?: string
): Program[] {
  return pool
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => {
      if (category && a.category === category && b.category !== category) return -1;
      if (category && b.category === category && a.category !== category) return 1;
      return 0;
    })
    .slice(0, 3);
}

export async function getRelatedPKPrograms(
  currentSlug: string,
  category?: string
): Promise<Program[]> {
  const pool = await getPKRelatedProgramPool();
  return selectRelatedPKPrograms(pool, currentSlug, category);
}

const fetchPKImpactStatsCached = unstable_cache(
  async (): Promise<AchievementCounter[]> => {
    try {
      const { data, error } = await supabase
        .from("achievement_counters")
        .select(COUNTER_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return fallbackImpactStats as unknown as AchievementCounter[];
      }
      return (data as AchievementCounter[]) || (fallbackImpactStats as unknown as AchievementCounter[]);
    } catch (err) {
      console.warn("[getPKImpactStats] Exception, using fallback:", err);
      return fallbackImpactStats as unknown as AchievementCounter[];
    }
  },
  ["pk-impact-stats", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKImpactStats = cache(fetchPKImpactStatsCached);

const fetchPKTeamCached = unstable_cache(
  async (): Promise<TeamMember[]> => {
    try {
      const { data, error } = await supabase
        .from("team_members")
        .select(TEAM_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return fallbackPKTeam;
      }
      const resolved = resolveOverrides<TeamMember>((data as TeamMember[]) || [], PK_SITE_ID);
      return resolved.length > 0 ? resolved : fallbackPKTeam;
    } catch (err) {
      console.warn("[getPKTeam] Exception, using fallback:", err);
      return fallbackPKTeam;
    }
  },
  ["pk-team", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKTeam = cache(fetchPKTeamCached);

export async function getCALeadershipTeam(): Promise<TeamMember[]> {
  return getPKTeam();
}

const fetchPKFaqCategoriesCached = unstable_cache(
  async (): Promise<FaqCategory[]> => {
    try {
      const { data, error } = await supabase
        .from("faq_categories")
        .select(FAQ_CAT_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) {
        return [];
      }
      return (data as FaqCategory[]) || [];
    } catch (err) {
      console.warn("[getPKFaqCategories] Exception:", err);
      return [];
    }
  },
  ["pk-faq-categories", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKFaqCategories = cache(fetchPKFaqCategoriesCached);

const fetchPKFaqsCached = unstable_cache(
  async (): Promise<FaqItem[]> => {
    try {
      const [faqsRes, catsRes] = await Promise.all([
        supabase
          .from("faq_items")
          .select(FAQ_ITEM_COLS)
          .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
          .eq("status", "published")
          .is("deleted_at", null)
          .order("sort_order", { ascending: true }),
        supabase
          .from("faq_categories")
          .select(FAQ_CAT_COLS)
          .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
          .eq("status", "published")
          .is("deleted_at", null)
          .order("sort_order", { ascending: true }),
      ]);

      const catMap = new Map<string, string>();
      if (catsRes.data) {
        catsRes.data.forEach((c) => catMap.set(c.id, c.label));
      }

      if (faqsRes.data && faqsRes.data.length > 0) {
        return (faqsRes.data as FaqItem[]).map((f) => ({
          ...f,
          category_label: f.category_id
            ? catMap.get(f.category_id) || "General Questions"
            : "General Questions",
        }));
      }

      return pkFaqs.map((f, idx) => ({
        id: f.id,
        site_id: PK_SITE_ID,
        category_id: null,
        category_label: f.category,
        question: f.question,
        answer: f.answer,
        placement: "page",
        status: "published" as const,
        sort_order: idx,
      }));
    } catch (err) {
      console.warn("[getPKFaqs] Exception, using pkFaqs:", err);
      return pkFaqs.map((f, idx) => ({
        id: f.id,
        site_id: PK_SITE_ID,
        category_id: null,
        category_label: f.category,
        question: f.question,
        answer: f.answer,
        placement: "page",
        status: "published" as const,
        sort_order: idx,
      }));
    }
  },
  ["pk-faqs", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKFaqs = cache(fetchPKFaqsCached);

const fetchPKReportsCached = unstable_cache(
  async (): Promise<Report[]> => {
    try {
      const { data, error } = await supabase
        .from("reports")
        .select(REPORT_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("year", { ascending: false });

      if (error || !data || data.length === 0) {
        return fallbackPKReports;
      }
      const resolved = resolveOverrides<Report>((data as Report[]) || [], PK_SITE_ID);
      return resolved.length > 0 ? resolved : fallbackPKReports;
    } catch (err) {
      console.warn("[getPKReports] Exception, using fallback:", err);
      return fallbackPKReports;
    }
  },
  ["pk-reports", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKReports = cache(fetchPKReportsCached);

const fetchPKPostsCached = unstable_cache(
  async (): Promise<Post[]> => {
    try {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_LIST_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("published_at", { ascending: false, nullsFirst: false });

      if (error || !data || data.length === 0) {
        return fallbackPKPosts;
      }

      const mapped = (data as unknown as PostListRow[]).map((row) => ({
        ...row,
        body: Array.isArray(row.body_tags) ? { tags: row.body_tags } : undefined,
      })) as Post[];

      const resolved = resolveOverrides<Post>(mapped, PK_SITE_ID);
      return resolved.length > 0 ? resolved : fallbackPKPosts;
    } catch (err) {
      console.warn("[getPKPosts] Exception, using fallback:", err);
      return fallbackPKPosts;
    }
  },
  ["pk-posts", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKPosts = cache(fetchPKPostsCached);

const fetchPKPostSitemapEntriesCached = unstable_cache(
  async (): Promise<Array<{ slug: string; published_at: string | null }>> => {
    try {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_SITEMAP_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("published_at", { ascending: false, nullsFirst: false });

      if (error || !data || data.length === 0) {
        return fallbackPKPosts.map((p) => ({ slug: p.slug, published_at: p.published_at }));
      }

      const resolved = resolveOverrides(
        data as Array<{
          id: string;
          slug: string;
          published_at: string | null;
          site_id: string | null;
          override_of_id?: string | null;
          sort_order?: number;
        }>,
        PK_SITE_ID
      );
      return resolved.length > 0
        ? resolved.map((p) => ({ slug: p.slug, published_at: p.published_at }))
        : fallbackPKPosts.map((p) => ({ slug: p.slug, published_at: p.published_at }));
    } catch {
      return fallbackPKPosts.map((p) => ({ slug: p.slug, published_at: p.published_at }));
    }
  },
  ["pk-post-sitemap", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKPostSitemapEntries = cache(fetchPKPostSitemapEntriesCached);

const fetchPKPostBySlugCached = unstable_cache(
  async (slug: string): Promise<Post | null> => {
    try {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_DETAIL_COLS)
        .eq("slug", slug)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null);

      if (!error && data && data.length > 0) {
        const resolved = resolveOverrides<Post>(data as Post[], PK_SITE_ID);
        if (resolved[0]) return resolved[0];
      }

      return fallbackPKPosts.find((p) => p.slug === slug) || null;
    } catch (err) {
      console.warn("[getPKPostBySlug] Exception:", err);
      return fallbackPKPosts.find((p) => p.slug === slug) || null;
    }
  },
  ["pk-post-by-slug", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKPostBySlug = cache(fetchPKPostBySlugCached);

const fetchPKRelatedPostPoolCached = unstable_cache(
  async (): Promise<Post[]> => {
    try {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_RELATED_COLS)
        .or(`site_id.is.null,site_id.eq.${PK_SITE_ID}`)
        .eq("status", "published")
        .is("deleted_at", null)
        .order("published_at", { ascending: false, nullsFirst: false });

      if (!error && data && data.length > 0) {
        const resolved = resolveOverrides<Post>(data as Post[], PK_SITE_ID);
        if (resolved.length > 0) return resolved;
      }
      return fallbackPKPosts;
    } catch {
      return fallbackPKPosts;
    }
  },
  ["pk-related-post-pool", PK_SITE_ID],
  { revalidate: REVALIDATE_SECONDS }
);

export const getPKRelatedPostPool = cache(fetchPKRelatedPostPoolCached);

export async function getRelatedPKPosts(currentSlug: string): Promise<Post[]> {
  const pool = await getPKRelatedPostPool();
  return pool.filter((p) => p.slug !== currentSlug).slice(0, 3);
}
