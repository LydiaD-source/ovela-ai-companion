DO $$
DECLARE youtube_job record;
BEGIN
  FOR youtube_job IN SELECT jobid FROM cron.job WHERE jobname = 'weekly-ovela-youtube-sync' OR command LIKE '%/functions/v1/sync-youtube-channel%'
  LOOP
    PERFORM cron.unschedule(youtube_job.jobid);
  END LOOP;
END $$;