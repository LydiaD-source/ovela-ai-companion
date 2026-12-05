import { generateSpeech, GatewayError } from "npm:@lovable.dev/ai-gateway@0.1.21";
import type {} from "../_shared/ai-gateway/models.d.ts";
import { encode as encodeBase64 } from "https://deno.land/std@0.168.0/encoding/base64.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Isabella's voice: Gemini 2.5 Pro TTS with the warm, natural "Sulafat" voice.
const TTS_MODEL = "google/gemini-2.5-pro-tts" as const;
const VOICE_NAME = "Sulafat";
const STYLE = "Speak warmly and naturally, like a friendly, confident host having a relaxed conversation, with a gentle smile in your voice and natural pacing:";

// Gemini may return raw 16-bit PCM (audio/L16). Wrap it in a WAV header so browsers can play it.
function pcmToWav(pcm: Uint8Array, sampleRate: number, channels = 1): Uint8Array {
  const header = new ArrayBuffer(44);
  const v = new DataView(header);
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, channels, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * channels * 2, true);
  v.setUint16(32, channels * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length, true);
  const out = new Uint8Array(44 + pcm.length);
  out.set(new Uint8Array(header), 0); out.set(pcm, 44);
  return out;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  try {
    const { text } = await req.json();
    if (!text || typeof text !== 'string') throw new Error('Text is required');
    const clean = text.trim().slice(0, 4000);

    const audio = await generateSpeech({
      model: TTS_MODEL,
      contents: [{ role: 'user', parts: [{ text: `${STYLE}\n\n${clean}` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } } },
      },
    });

    let bytes = new Uint8Array(await (await audio.blob()).arrayBuffer());
    let contentType = (audio.contentType || 'audio/wav').toLowerCase();
    if (contentType.includes('l16') || contentType.includes('pcm')) {
      const rate = Number(/rate=(\d+)/.exec(contentType)?.[1] || 24000);
      bytes = pcmToWav(bytes, rate);
      contentType = 'audio/wav';
    }
    contentType = contentType.split(';')[0].trim();
    const b64 = encodeBase64(bytes);
    console.log('TTS ok', { bytes: bytes.length, contentType });

    return new Response(JSON.stringify({ success: true, audioContent: b64, contentType, audioUrl: `data:${contentType};base64,${b64}` }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (error) {
    const info = error instanceof GatewayError ? { code: error.code, status: error.httpStatus } : {};
    console.error('text-to-speech error:', error, info);
    return new Response(JSON.stringify({ success: false, error: (error as Error).message, ...info }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
