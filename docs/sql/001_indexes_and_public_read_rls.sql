-- ============================================================================
-- REVIEW ONLY — DO NOT RUN AUTOMATICALLY
-- Purpose: Partial indexes + public read (anon) RLS policies for AWF Pakistan
--          (shared Supabase database with awfca-next).
--
-- Schema verification status:
--   - Table and column names verified read-only via live PostgREST OpenAPI spec.
--   - Baseline RLS policies and initial indexes inspected in sibling repo
--     awfca-next/supabase/migrations/20260718000001_initial_schema.sql.
--   - Live pg_indexes and pg_policies state: UNVERIFIED (not exposed over REST).
--     All statements are idempotent (IF NOT EXISTS / DROP POLICY IF EXISTS).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Partial Indexes for Published Public Queries (lib/queries.ts)
-- ----------------------------------------------------------------------------
-- These cover the exact filters used by AWF Pakistan (and awfca-next):
--   WHERE status = 'published' AND deleted_at IS NULL
--   AND (site_id IS NULL OR site_id = <site_uuid>)
-- Note: For large tables in production, consider running CREATE INDEX CONCURRENTLY
-- outside a transaction block.

CREATE INDEX IF NOT EXISTS programs_published_site_sort_idx
  ON public.programs (site_id, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS programs_published_slug_site_idx
  ON public.programs (slug, site_id)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS posts_published_site_published_at_idx
  ON public.posts (site_id, published_at DESC NULLS LAST)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS posts_published_slug_site_idx
  ON public.posts (slug, site_id)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS achievement_counters_published_site_sort_idx
  ON public.achievement_counters (site_id, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS team_members_published_site_sort_idx
  ON public.team_members (site_id, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS faq_categories_published_site_sort_idx
  ON public.faq_categories (site_id, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS faq_items_published_site_sort_idx
  ON public.faq_items (site_id, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS reports_published_site_year_sort_idx
  ON public.reports (site_id, year DESC, sort_order)
  WHERE status = 'published' AND deleted_at IS NULL;

-- ----------------------------------------------------------------------------
-- 2. Public Read RLS Policies (TO anon ONLY)
-- ----------------------------------------------------------------------------
-- Prerequisite before switching lib/queries.ts from SUPABASE_SERVICE_ROLE_KEY
-- to NEXT_PUBLIC_SUPABASE_ANON_KEY.
--
-- Effect on awfca-next (shared DB):
--   - Existing policies in awfca-next apply TO authenticated (admin/CMS editors).
--     Because these policies are scoped TO anon, authenticated CMS users keep
--     their exact site_memberships / can_read_content(site_id) restrictions.
--   - Draft rows (status = 'draft') and soft-deleted rows (deleted_at IS NOT NULL)
--     remain unreadable to anon.
--   - If you restrict anon reads strictly to Pakistan site_id here, awfca-next
--     would NOT be able to read Canada/UK rows using anon. Keeping the policy
--     at (status = 'published' AND deleted_at IS NULL) supports all active public
--     sites safely (each app filters by its own site_id).
--   - Sensitive tables (form_submissions, profiles, site_memberships, sites,
--     audit_events, role_permissions) intentionally have NO anon policies.

DROP POLICY IF EXISTS programs_public_anon_select ON public.programs;
CREATE POLICY programs_public_anon_select
  ON public.programs
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS posts_public_anon_select ON public.posts;
CREATE POLICY posts_public_anon_select
  ON public.posts
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS achievement_counters_public_anon_select ON public.achievement_counters;
CREATE POLICY achievement_counters_public_anon_select
  ON public.achievement_counters
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS team_members_public_anon_select ON public.team_members;
CREATE POLICY team_members_public_anon_select
  ON public.team_members
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS faq_categories_public_anon_select ON public.faq_categories;
CREATE POLICY faq_categories_public_anon_select
  ON public.faq_categories
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS faq_items_public_anon_select ON public.faq_items;
CREATE POLICY faq_items_public_anon_select
  ON public.faq_items
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);

DROP POLICY IF EXISTS reports_public_anon_select ON public.reports;
CREATE POLICY reports_public_anon_select
  ON public.reports
  FOR SELECT
  TO anon
  USING (status = 'published' AND deleted_at IS NULL);
