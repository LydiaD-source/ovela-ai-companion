// Retired permanently: scheduled and manual YouTube imports must never run.
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { youtubeSyncDisabledResponse } from './disabled.ts';

Deno.serve((req) => youtubeSyncDisabledResponse(req, corsHeaders));
