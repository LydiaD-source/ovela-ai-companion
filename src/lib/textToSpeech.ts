import { supabase } from '@/integrations/supabase/client';

/**
 * Isabella's voice: text is sent to the `text-to-speech` backend function
 * (Lovable AI Gateway, Gemini 2.5 Pro TTS, "Sulafat" voice). Long replies are
 * split into short phrases; the next phrase is generated while the current one
 * plays, so she starts talking sooner and sounds continuous. Any failure is
 * silent — the text reply always remains visible in the chat.
 */

type SpeakingListener = (isSpeaking: boolean) => void;

/** Split text into natural phrases of roughly maxLen characters. Exported for tests. */
export function splitForSpeech(text: string, maxLen = 220): string[] {
  const sentences = text.replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g) || [];
  const chunks: string[] = [];
  let current = '';
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    // First chunk stays short so audio starts quickly.
    const limit = chunks.length === 0 ? Math.min(maxLen, 140) : maxLen;
    if (current && (current + ' ' + s).length > limit) { chunks.push(current); current = s; }
    else current = current ? `${current} ${s}` : s;
  }
  if (current) chunks.push(current);
  return chunks;
}

/** Build a playable data URL from the backend response, honouring its content type. Exported for tests. */
export function audioUrlFromResponse(data: any): string | null {
  if (!data) return null;
  if (typeof data.audioUrl === 'string' && data.audioUrl.startsWith('data:')) return data.audioUrl;
  if (typeof data.url === 'string') return data.url;
  const b64 = data.audioContent || data.base64;
  if (!b64) return null;
  const type = (typeof data.contentType === 'string' && data.contentType) || 'audio/wav';
  return `data:${type};base64,${b64}`;
}

export class TextToSpeechService {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private generation = 0; // bumps on every new speak/stop to cancel older queues
  private singleCallback: SpeakingListener | null = null;
  private listeners = new Set<SpeakingListener>();

  setOnSpeakingChange(callback: SpeakingListener) { this.singleCallback = callback; }

  addSpeakingListener(cb: SpeakingListener): () => void {
    this.listeners.add(cb);
    return () => { this.listeners.delete(cb); };
  }

  private setSpeaking(v: boolean) {
    if (this.isPlaying === v) return;
    this.isPlaying = v;
    this.singleCallback?.(v);
    this.listeners.forEach(l => l(v));
  }

  async generateSpeech(text: string): Promise<string | null> {
    try {
      const { data, error } = await supabase.functions.invoke('text-to-speech', { body: { text: text.trim() } });
      if (error || !data?.success) { console.warn('[TTS] unavailable', error || data?.error); return null; }
      return audioUrlFromResponse(data);
    } catch (e) {
      console.warn('[TTS] request failed', e);
      return null;
    }
  }

  private playOnce(url: string, gen: number): Promise<void> {
    return new Promise((resolve) => {
      if (gen !== this.generation) return resolve();
      if (!this.audio) this.audio = new Audio();
      const a = this.audio;
      const done = () => { a.onended = null; a.onerror = null; resolve(); };
      a.onended = done;
      a.onerror = done;
      a.src = url;
      a.play().catch((e) => { console.warn('[TTS] playback blocked', e); done(); });
    });
  }

  async playAudio(audioUrl: string): Promise<void> {
    const gen = ++this.generation;
    this.setSpeaking(true);
    await this.playOnce(audioUrl, gen);
    if (gen === this.generation) this.setSpeaking(false);
  }

  /** Speak text; resolves when finished (or interrupted). A new call interrupts the previous one. */
  async speakText(text: string, _voice?: string): Promise<void> {
    const chunks = splitForSpeech(text);
    if (!chunks.length) return;
    this.stopPlaybackOnly();
    const gen = ++this.generation;
    const pending = chunks.map(() => null as Promise<string | null> | null);
    const fetchAt = (i: number) => (pending[i] ??= this.generateSpeech(chunks[i]));
    fetchAt(0);
    if (chunks.length > 1) fetchAt(1);
    let spoke = false;
    for (let i = 0; i < chunks.length; i++) {
      const url = await fetchAt(i);
      if (gen !== this.generation) return;
      if (i + 2 < chunks.length) fetchAt(i + 2);
      if (!url) continue;
      if (!spoke) { spoke = true; this.setSpeaking(true); }
      await this.playOnce(url, gen);
      if (gen !== this.generation) return;
    }
    this.setSpeaking(false);
  }

  private stopPlaybackOnly() {
    if (this.audio) { try { this.audio.pause(); } catch {} }
  }

  stopAudio(): void {
    this.generation++;
    this.stopPlaybackOnly();
    this.setSpeaking(false);
  }

  get isCurrentlyPlaying(): boolean { return this.isPlaying; }
}

export const textToSpeechService = new TextToSpeechService();
