/** Side-effect-free tombstone for all scheduled and manual import requests. */
export function youtubeSyncDisabledResponse(
  request: Request,
  corsHeaders: Record<string, string>,
): Response {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  return new Response(JSON.stringify({
    ok: false,
    disabled: true,
    reason: 'YouTube website library imports are permanently disabled.',
  }), {
    status: 410,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}