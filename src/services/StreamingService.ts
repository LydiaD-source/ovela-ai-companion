/**
 * StreamingService — voice-only Isabella.
 * The D-ID animated avatar has been retired; this keeps the same API so every
 * caller keeps working, and speaks through the shared text-to-speech service.
 */
import { textToSpeechService } from '@/lib/textToSpeech';

type ConnectionCallback = (connected: boolean) => void;
type SpeakingCallback = (speaking: boolean) => void;
interface SpeakParams { avatarUrl?: string; text: string; voiceId?: string }

const connectionListeners = new Set<ConnectionCallback>();
let connected = false;
const setConnected = (v: boolean) => { connected = v; connectionListeners.forEach(cb => cb(v)); };

export const StreamingService = {
  init: async (_avatarUrl?: string) => { setConnected(true); },
  speak: async (params: SpeakParams) => {
    if (!connected) setConnected(true);
    await textToSpeechService.speakText(params.text);
  },
  disconnect: () => { textToSpeechService.stopAudio(); setConnected(false); },
  onConnectionChange: (cb: ConnectionCallback) => { connectionListeners.add(cb); return () => { connectionListeners.delete(cb); }; },
  onSpeakingChange: (cb: SpeakingCallback) => textToSpeechService.addSpeakingListener(cb),
  getState: () => ({ isConnected: connected, isSpeaking: textToSpeechService.isCurrentlyPlaying, hasStream: false }),
};

export default StreamingService;
