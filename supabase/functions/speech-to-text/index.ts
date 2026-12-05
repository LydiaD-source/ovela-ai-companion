import { transcribeAudio, GatewayError } from "npm:@lovable.dev/ai-gateway@0.1.21";
import type {} from "../_shared/ai-gateway/models.d.ts";
import { decode as decodeBase64 } from "https://deno.land/std@0.168.0/encoding/base64.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const extFor = (mime: string) => mime.includes('mp4') || mime.includes('m4a') ? 'm4a'
  : mime.includes('ogg') ? 'ogg' : mime.includes('wav') ? 'wav' : mime.includes('mpeg') ? 'mp3' : 'webm';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { audio, mimeType, language } = await req.json();
    if (!audio) throw new Error('No audio data provided');
    const type = (mimeType || 'audio/webm').split(';')[0];
    const bytes = decodeBase64(audio);
    console.log('Transcribing', { bytes: bytes.length, type });

    const file = new File([bytes], `audio.${extFor(type)}`, { type });
    const result = await transcribeAudio({
      model: 'openai/gpt-transcribe',
      file,
      response_format: 'json',
      ...(typeof language === 'string' && /^[a-z]{2}/i.test(language) ? { language: language.slice(0, 2).toLowerCase() } : {}),
      keywords: ['Ovela', 'Isabella', 'IIPE', 'WellneSpirit', 'Digital Card'],
    });
    const text = typeof result === 'string' ? result : (result as { text?: string }).text || '';

    return new Response(JSON.stringify({ success: true, text: text.trim() }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (error) {
    const info = error instanceof GatewayError ? { code: error.code, status: error.httpStatus } : {};
    console.error('speech-to-text error:', error, info);
    return new Response(JSON.stringify({ success: false, error: (error as Error).message, ...info }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
