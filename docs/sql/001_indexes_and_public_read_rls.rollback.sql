-- ============================================================================
-- ROLLBACK SQL FOR 001_indexes_and_public_read_rls.sql
-- REVIEW ONLY — DO NOT RUN AUTOMATICALLY
-- Note: Only run after reverting any code using NEXT_PUBLIC_SUPABASE_ANON_KEY
--       for public reads back to SUPABASE_SERVICE_ROLE_KEY.
-- ============================================================================

-- 1. Drop public anon read policies
DROP POLICY IF EXISTS programs_public_anon_select ON public.programs;
DROP POLICY IF EXISTS posts_public_anon_select ON public.posts;
DROP POLICY IF EXISTS achievement_counters_public_anon_select ON public.achievement_counters;
DROP POLICY IF EXISTS team_members_public_anon_select ON public.team_members;
DROP POLICY IF EXISTS faq_categories_public_anon_select ON public.faq_categories;
DROP POLICY IF EXISTS faq_items_public_anon_select ON public.faq_items;
DROP POLICY IF EXISTS reports_public_anon_select ON public.reports;

-- 2. Drop partial indexes
DROP INDEX IF EXISTS public.programs_published_site_sort_idx;
DROP INDEX IF EXISTS public.programs_published_slug_site_idx;
DROP INDEX IF EXISTS public.posts_published_site_published_at_idx;
DROP INDEX IF EXISTS public.posts_published_slug_site_idx;
DROP INDEX IF EXISTS public.achievement_counters_published_site_sort_idx;
DROP INDEX IF EXISTS public.team_members_published_site_sort_idx;
DROP INDEX IF EXISTS public.faq_categories_published_site_sort_idx;
DROP INDEX IF EXISTS public.faq_items_published_site_sort_idx;
DROP INDEX IF EXISTS public.reports_published_site_year_sort_idx;
