/**
 * useWebSpeechSTT — push-to-talk speech-to-text.
 *
 * Records the microphone with MediaRecorder and transcribes on stop through the
 * `speech-to-text` backend function (Lovable AI Gateway, openai/gpt-transcribe).
 * Works in every modern browser (Chrome, Edge, Safari, Firefox). Starting the mic
 * interrupts Isabella if she is speaking, for natural two-way conversation.
 * If transcription fails, the error is surfaced and typing still works.
 */
import { useState, useRef, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { textToSpeechService } from '@/lib/textToSpeech';

interface UseWebSpeechSTTProps {
  onAutoSend?: (text: string) => void;
  lang?: string;
  silenceTimeout?: number;
}

type Phase = 'idle' | 'listening' | 'processing' | 'ai_speaking';

interface UseWebSpeechSTTReturn {
  isListening: boolean;
  isSupported: boolean;
  interimTranscript: string;
  finalTranscript: string;
  conversationPhase: Phase;
  start: () => void;
  stop: () => Promise<string>;
  setAISpeaking: (speaking: boolean) => void;
  error: string | null;
}

const MIN_MESSAGE_LENGTH = 2;
const MIME_CANDIDATES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];

const blobToBase64 = (blob: Blob) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onloadend = () => resolve(String(r.result).split(',')[1] || '');
  r.onerror = reject;
  r.readAsDataURL(blob);
});

export const useWebSpeechSTT = ({ onAutoSend, lang = '' }: UseWebSpeechSTTProps = {}): UseWebSpeechSTTReturn => {
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [finalTranscript, setFinalTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [conversationPhase, setConversationPhase] = useState<Phase>('idle');

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const onAutoSendRef = useRef(onAutoSend);
  const langRef = useRef(lang);
  useEffect(() => { onAutoSendRef.current = onAutoSend; }, [onAutoSend]);
  useEffect(() => { langRef.current = lang; }, [lang]);

  const isSupported = typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  };
  useEffect(() => () => { try { recorderRef.current?.stop(); } catch {} releaseStream(); }, []);

  const start = useCallback(async () => {
    if (!isSupported) { setError('not-supported'); return; }
    if (recorderRef.current?.state === 'recording') return;
    textToSpeechService.stopAudio(); // let the visitor interrupt Isabella
    setError(null); setFinalTranscript(''); setInterimTranscript('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      streamRef.current = stream;
      const mimeType = MIME_CANDIDATES.find(t => MediaRecorder.isTypeSupported?.(t));
      const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      rec.start(250);
      recorderRef.current = rec;
      setIsListening(true);
      setConversationPhase('listening');
    } catch (e) {
      console.warn('[STT] microphone unavailable', e);
      setError('not-allowed');
      releaseStream();
    }
  }, [isSupported]);

  const stop = useCallback(async (): Promise<string> => {
    const rec = recorderRef.current;
    recorderRef.current = null;
    setIsListening(false);
    if (!rec || rec.state === 'inactive') { releaseStream(); setConversationPhase('idle'); return ''; }
    await new Promise<void>(resolve => { rec.onstop = () => resolve(); try { rec.stop(); } catch { resolve(); } });
    releaseStream();
    const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
    chunksRef.current = [];
    if (blob.size < 1200) { setConversationPhase('idle'); return ''; }
    setConversationPhase('processing');
    setInterimTranscript('Transcribing…');
    try {
      const audio = await blobToBase64(blob);
      const { data, error: fnError } = await supabase.functions.invoke('speech-to-text', {
        body: { audio, mimeType: blob.type, language: langRef.current || undefined },
      });
      if (fnError || !data?.success) throw new Error(fnError?.message || data?.error || 'transcription failed');
      const text = String(data.text || '').trim();
      setInterimTranscript('');
      setConversationPhase('idle');
      if (text.length < MIN_MESSAGE_LENGTH) return '';
      setFinalTranscript(text);
      onAutoSendRef.current?.(text);
      return text;
    } catch (e) {
      console.warn('[STT] transcription failed', e);
      setInterimTranscript('');
      setError('transcription-failed');
      setConversationPhase('idle');
      return '';
    }
  }, []);

  const setAISpeaking = useCallback((speaking: boolean) => {
    if (recorderRef.current) return; // visitor is talking; keep their phase
    setConversationPhase(speaking ? 'ai_speaking' : 'idle');
  }, []);

  return { isListening, isSupported, interimTranscript, finalTranscript, conversationPhase, start, stop, setAISpeaking, error };
};
