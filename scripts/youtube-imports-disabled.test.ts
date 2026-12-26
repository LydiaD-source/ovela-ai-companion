import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { youtubeSyncDisabledResponse } from '../supabase/functions/sync-youtube-channel/disabled';

test('scheduled and manual YouTube imports remain permanently disabled', async () => {
  for (const body of [{ trigger: 'cron' }, { secret: 'manual-test' }]) {
    const response = youtubeSyncDisabledResponse(new Request('https://example.com', {
      method: 'POST', body: JSON.stringify(body),
    }), { 'Access-Control-Allow-Origin': '*' });
    assert.equal(response.status, 410);
    assert.deepEqual(await response.json(), {
      ok: false, disabled: true,
      reason: 'YouTube website library imports are permanently disabled.',
    });
  }
});

test('legacy YouTube import commands refuse to run', () => {
  for (const script of ['fetch-youtube-metadata.ts', 'fetch-youtube-transcripts.ts']) {
    const result = spawnSync('bun', [`scripts/${script}`], { encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /YouTube website library imports are permanently disabled/);
  }
});