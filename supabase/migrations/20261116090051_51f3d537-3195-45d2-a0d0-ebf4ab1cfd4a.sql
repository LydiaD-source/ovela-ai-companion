DROP POLICY IF EXISTS "Authenticated can read sync runs" ON public.youtube_sync_runs;
CREATE POLICY "Admins can read sync runs" ON public.youtube_sync_runs
  FOR SELECT TO authenticated USING (public.is_admin_user());

DROP POLICY IF EXISTS "Public can read synced videos" ON public.youtube_videos_synced;
CREATE POLICY "Public can read published synced videos" ON public.youtube_videos_synced
  FOR SELECT TO anon, authenticated
  USING (video_id IS NOT NULL AND (published_at IS NULL OR published_at <= now()));