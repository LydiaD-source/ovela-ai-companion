import { describe, test as it } from 'node:test';
import { strict as assert } from 'node:assert';
import { audioUrlFromResponse, splitForSpeech } from './textToSpeech';

describe('Isabella voice playback', () => {
  it('uses the audio content type returned by the voice service instead of assuming MP3', () => {
    assert.equal(audioUrlFromResponse({ audioContent: 'AAAA', contentType: 'audio/wav' }), 'data:audio/wav;base64,AAAA');
  });
  it('splits long replies into short phrases so speech starts quickly', () => {
    const chunks = splitForSpeech('One sentence here. '.repeat(30));
    assert.ok(chunks.length > 1);
    assert.ok(chunks[0].length <= 140);
  });
});
