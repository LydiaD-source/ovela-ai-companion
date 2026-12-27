import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { getCardShowcaseCopy } from '@/config/cardShowcaseCopy';
import { Volume2, VolumeX, Send, Loader2, RotateCcw, Mic, MicOff, Globe, Check, X, Paperclip, FileText, Image as ImageIcon, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { textToSpeechService } from '@/lib/textToSpeech';
import { isabellaAPI, type IsabellaAttachment } from '@/lib/isabellaAPI';
import VideoCard from '@/components/Chat/VideoCard';
import { VIDEO_CATEGORIES, getVideosByCategory, getFallbackVideos } from '@/config/videoCatalog';
import { extractAssessmentReport, downloadAssessmentReport, isMeaningfulAssessmentReport, assessmentReportToBase64, assessmentReportFilename, type AssessmentReport } from '@/lib/assessmentReport';
import { supabase } from '@/integrations/supabase/client';
import { trackChatOpen } from '@/lib/usageBeacon';
import { humanizeForSpeech } from '@/lib/humanizeSpeech';
import { ISABELLA_PORTRAIT_URL } from '@/config/isabellaPortrait';

import { useWebSpeechSTT } from '@/hooks/useWebSpeechSTT';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  videoCategory?: string;
  videoCount?: number;
  selectedVideoIds?: string[];
  report?: AssessmentReport | null;
  attachmentNames?: string[];
}


interface FullWellnessGeniUIProps {
  isGuestMode?: boolean;
  defaultPersona?: string;
  allowedPersonas?: string[];
  showOnlyPromoter?: boolean;
  onAIResponse?: (text: string) => void;
  onReady?: () => void;
  isAISpeaking?: boolean;
  onClose?: () => void;
  initialMessage?: string;
}

const LANGUAGES = [
  { code: '', label: 'Auto-Detect', flag: '🌍' },
  { code: 'en-US', label: 'English', flag: '🇬🇧' },
  { code: 'fr-FR', label: 'Français', flag: '🇫🇷' },
  { code: 'es-ES', label: 'Español', flag: '🇪🇸' },
  { code: 'de-DE', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'pl-PL', label: 'Polski', flag: '🇵🇱' },
  { code: 'it-IT', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt-PT', label: 'Português', flag: '🇵🇹' },
];


// Lead capture is handled entirely by the AI backend via tool calls — no frontend patterns needed

const FullWellnessGeniUI: React.FC<FullWellnessGeniUIProps> = ({
  defaultPersona = 'isabella-navia',
  onAIResponse,
  onReady,
  isAISpeaking = false,
  onClose,
  initialMessage,
}) => {
  const { t, i18n } = useTranslation();
  const opener = getCardShowcaseCopy(i18n.language).isabella;

  // ── Conversation persistence ──────────────────────────────────────────────
  // Survives tab switches (uploading photos, checking calendar/bloodwork),
  // accidental reloads, and mobile app backgrounding. Critical for assessments
  // where users routinely leave the page mid-flow.
  const STORAGE_KEY = 'ovela_chat_session_v1';
  const readPersisted = () => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      // Expire stale sessions after 30 minutes — long enough to switch apps/upload
      // photos, short enough that reopening the site later feels like a fresh start.
      if (p?.savedAt && Date.now() - p.savedAt > 30 * 60 * 1000) return null;
      return p;
    } catch { return null; }
  };
  const persisted = readPersisted();

  const [messages, setMessages] = useState<Message[]>(() => {
    if (!persisted?.messages) return [];
    try {
      return persisted.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
    } catch { return []; }
  });
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [emailInputMode, setEmailInputMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    // Auto-detect from browser locale on first load. User can still override
    // via the language menu. Falls back to empty (= server default English).
    if (typeof navigator === 'undefined') return '';
    const nav = (navigator.language || '').toLowerCase();
    const base = nav.split('-')[0];
    const match = LANGUAGES.find(l => l.code && l.code.toLowerCase().startsWith(base));
    return match?.code || '';
  });
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [shownByCategory, setShownByCategory] = useState<Record<string, string[]>>(persisted?.shownByCategory || {});
  const [pendingAttachments, setPendingAttachments] = useState<IsabellaAttachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Header avatar mirror — mobile uses the same processed D-ID canvas as the hero,
  // not the raw WebRTC video. That prevents old fallback photos / white video mats
  // from appearing when the animation starts.
  const headerCanvasRef = useRef<HTMLCanvasElement>(null);
  const [hasHeaderStream, setHasHeaderStream] = useState(false);
  const [headerIsSpeaking, setHeaderIsSpeaking] = useState(false);
  useEffect(() => {
    let raf = 0;
    let frameSeen = false;

    const mirrorFrame = () => {
      const source = (window as any).__AVATAR_CANVAS_REF__ as HTMLCanvasElement | undefined;
      const target = headerCanvasRef.current;

      if (source && target && source.width > 0 && source.height > 0) {
        if (target.width !== source.width || target.height !== source.height) {
          target.width = source.width;
          target.height = source.height;
        }

        const ctx = target.getContext('2d', { alpha: true });
        if (ctx) {
          ctx.clearRect(0, 0, target.width, target.height);
          ctx.drawImage(source, 0, 0, target.width, target.height);
          if (!frameSeen) {
            frameSeen = true;
            setHasHeaderStream(true);
          }
        }
      }

      raf = window.requestAnimationFrame(mirrorFrame);
    };

    raf = window.requestAnimationFrame(mirrorFrame);
    const onStart = () => setHeaderIsSpeaking(true);
    const onEnd = () => setHeaderIsSpeaking(false);
    window.addEventListener('avatar-frame-ready', onStart);
    window.addEventListener('avatar-speech-end', onEnd);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('avatar-frame-ready', onStart);
      window.removeEventListener('avatar-speech-end', onEnd);
    };
  }, []);
  // Tool context persists for the whole assessment session, not just the first message.
  const [toolCtx, setToolCtx] = useState<{ tool_context?: string; authority_topic?: string } | null>(() => {
    if (typeof window === 'undefined') return null;
    const w = (window as any).__ISABELLA_CTX__;
    // Read only: initializers must stay pure (React may run them twice). Cleared after mount below.
    if (w) return w;
    return persisted?.toolCtx || null;
  });
  useEffect(() => { try { delete (window as any).__ISABELLA_CTX__; } catch {} }, []);

  // Persist on changes (debounced via microtask is overkill; this is light).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        savedAt: Date.now(),
        messages,
        toolCtx,
        shownByCategory,
      }));
    } catch { /* quota / private mode */ }
  }, [messages, toolCtx, shownByCategory]);

  // Report chat opens to WellnessGeni admin tracking.
  useEffect(() => {
    trackChatOpen();
  }, []);

  // Listen for tool launches that happen while the chat is already open.
  useEffect(() => {
    const onCtx = (e: Event) => {
      const d = (e as CustomEvent).detail || {};
      setToolCtx({ tool_context: d.tool_context, authority_topic: d.authority_topic });
    };
    const onReset = () => {
      setMessages([]);
      setToolCtx(null);
      setShownByCategory({});
      setPendingAttachments([]);
      initialSentRef.current = false;
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
    };
    window.addEventListener('isabella:tool-context', onCtx as EventListener);
    window.addEventListener('isabella:reset', onReset as EventListener);
    return () => {
      window.removeEventListener('isabella:tool-context', onCtx as EventListener);
      window.removeEventListener('isabella:reset', onReset as EventListener);
    };
  }, []);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  // Ref to hold latest sendMessage to avoid stale closures
  const sendMessageRef = useRef<(text: string) => void>(() => {});

  // Web Speech STT - fills input on stop so user clicks Send
  const {
    isListening,
    isSupported: isWebSpeechSupported,
    interimTranscript,
    finalTranscript,
    conversationPhase,
    start: startListening,
    stop: stopListening,
    setAISpeaking,
    error: speechError
  } = useWebSpeechSTT({
    onAutoSend: useCallback((text: string) => {
      // Instead of auto-sending, populate input so user hits Send
      setInputText(text);
    }, []),
    lang: selectedLanguage,
  });

  // Tell the visitor when the microphone can't be used — typing always still works
  useEffect(() => {
    if (!speechError) return;
    toast({
      title: speechError === 'not-allowed' ? 'Microphone unavailable' : "Couldn't catch that",
      description: speechError === 'not-allowed' ? 'Please allow microphone access, or type your message.' : 'Please try speaking again, or type your message.',
    });
  }, [speechError]);

  // Sync AI speaking state
  useEffect(() => {
    setAISpeaking(isAISpeaking);
  }, [isAISpeaking, setAISpeaking]);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.parentElement?.scrollTo({
      top: messagesEndRef.current.parentElement.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages]);

  // Notify parent when ready
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  // Close language menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setShowLanguageMenu(false);
      }
    };
    
    if (showLanguageMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showLanguageMenu]);

  // Send message — all lead capture is handled by the AI backend via tool calls
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const attachmentsToSend = pendingAttachments;
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
      attachmentNames: attachmentsToSend.map(a => a.name || a.mime_type),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setPendingAttachments([]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.sender === 'user' ? 'user' as const : 'assistant' as const,
        content: m.text
      }));
      const isa = await isabellaAPI.sendMessage(text, defaultPersona, history, {
        page_context: typeof window !== 'undefined' ? `User is on ${window.location.pathname}` : undefined,
        tool_context: toolCtx?.tool_context,
        authority_topic: toolCtx?.authority_topic,
        attachments: attachmentsToSend,
        language: selectedLanguage || undefined,
      });
      const rawText = isa.message || "I'm sorry — I didn't get that. Please try again.";
      // Extract any structured assessment report and strip it from the visible text.
      const { report: embeddedReport, cleaned } = extractAssessmentReport(rawText);
      const baseReport = isMeaningfulAssessmentReport(embeddedReport)
        ? embeddedReport
        : isMeaningfulAssessmentReport(isa.assessmentReport)
          ? isa.assessmentReport
          : null;
      // Stamp the user's chat language onto the report so the PDF chrome
      // (header, section titles, footer) renders in their language.
      const report: AssessmentReport | null = baseReport
        ? { ...baseReport, language: selectedLanguage || baseReport.language || 'en' }
        : null;
      const assistantText = cleaned || rawText;

      let selectedVideoIds: string[] | undefined;
      const cat = isa.videoSuggestion?.category;
      const count = isa.videoSuggestion?.count || 2;
      if (cat) {
        const allVids = getVideosByCategory(cat).length > 0 ? getVideosByCategory(cat) : getFallbackVideos();
        const seen = new Set(shownByCategory[cat] || []);
        const pool = allVids.filter(v => !seen.has(v.id));
        const source = pool.length > 0 ? pool : allVids;
        const picked = [...source].sort(() => Math.random() - 0.5).slice(0, count);
        selectedVideoIds = picked.map(v => v.id);
        setShownByCategory(prev => ({
          ...prev,
          [cat]: [...(prev[cat] || []), ...selectedVideoIds!]
        }));
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: assistantText,
        sender: 'assistant',
        timestamp: new Date(),
        videoCategory: cat,
        videoCount: count,
        selectedVideoIds,
        report,
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Trigger D-ID or TTS — humanize so units/punctuation sound natural.
      const spoken = humanizeForSpeech(assistantText);
      if (onAIResponse && spoken) {
        onAIResponse(spoken);
      } else if (!isMuted && spoken) {
        try { await textToSpeechService.speakText(spoken); } catch {}
      }

    } catch (error) {
      console.error('Chat error:', error);
      // Only show toast for genuine failures, not CRM-related post-processing
      const errMsg = error instanceof Error ? error.message : String(error);
      if (!/lead captured|email sent|crm/i.test(errMsg)) {
        toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
      }
    } finally {
      setIsLoading(false);
    }
  }, [defaultPersona, onAIResponse, isMuted, stopListening, messages, shownByCategory, pendingAttachments, toolCtx]);

  // File handler — images become data URLs, text/PDF/DOC are read as text.
  // Nothing is uploaded to storage. Files are sent inline with the next message.
  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const next: IsabellaAttachment[] = [];
    for (const file of Array.from(files).slice(0, 4)) {
      if (file.size > 8 * 1024 * 1024) {
        toast({ title: 'File too large', description: `${file.name} exceeds 8 MB.`, variant: 'destructive' });
        continue;
      }
      try {
        if (file.type.startsWith('image/')) {
          const dataUrl: string = await new Promise((res, rej) => {
            const r = new FileReader();
            r.onload = () => res(String(r.result));
            r.onerror = () => rej(r.error);
            r.readAsDataURL(file);
          });
          next.push({ name: file.name, mime_type: file.type, data_url: dataUrl });
        } else if (file.type === 'application/pdf') {
          // Extract text with pdfjs-dist
          const pdfjs: any = await import('pdfjs-dist');
          // @ts-ignore worker import
          const worker = await import('pdfjs-dist/build/pdf.worker.mjs?url').catch(() => null);
          if (worker?.default) pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
          const buf = await file.arrayBuffer();
          const pdf = await pdfjs.getDocument({ data: buf }).promise;
          let txt = '';
          for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
            const page = await pdf.getPage(i);
            const tc = await page.getTextContent();
            txt += tc.items.map((it: any) => it.str).join(' ') + '\n';
          }
          next.push({ name: file.name, mime_type: file.type, text: txt.trim().slice(0, 12000) });
        } else {
          // Treat anything else as text (txt/md/csv/docx-as-text)
          const t = await file.text();
          next.push({ name: file.name, mime_type: file.type || 'text/plain', text: t.slice(0, 12000) });
        }
      } catch (e) {
        console.error('Attachment error', e);
        toast({ title: 'Could not read file', description: file.name, variant: 'destructive' });
      }
    }
    if (next.length > 0) {
      setPendingAttachments(prev => [...prev, ...next].slice(0, 4));
      toast({ title: 'Attached', description: `${next.length} file(s) ready. Type your message and send.` });
    }
  }, []);

  // Keep sendMessageRef updated with latest sendMessage
  useEffect(() => {
    sendMessageRef.current = sendMessage;
  }, [sendMessage]);

  // Auto-send an initial message once (used for partner-context preload).
  // Skip if we restored a prior conversation — don't re-launch an assessment
  // the user is already in the middle of.
  const initialSentRef = useRef(false);
  useEffect(() => {
    if (initialMessage && !initialSentRef.current && messages.length === 0) {
      initialSentRef.current = true;
      setTimeout(() => sendMessageRef.current?.(initialMessage), 250);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInputMode) setEmailInputMode(false);
    sendMessage(inputText);
  };

  const handleReset = () => {
    setMessages([]);
    setToolCtx(null);
    setShownByCategory({});
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    toast({ title: "Chat Reset", description: "Conversation cleared." });
  };

    const toggleMic = () => {
    if (!isWebSpeechSupported) {
      toast({ title: "Voice Not Supported", description: "Use Chrome or Edge for voice input.", variant: "destructive" });
      return;
    }
    if (isListening) {
      // Stop listening — transcript goes to input, user will tap Send on the pill
      stopListening();
    } else {
      startListening();
    }
  };

    const handleVoiceSend = () => {
    // Send whatever is in the input (populated by STT)
    const text = (finalTranscript + ' ' + interimTranscript).trim() || inputText.trim();
    if (text) {
      setInputText(text);
      sendMessage(text);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-transparent" style={{ minHeight: 0 }}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-soft-white/10">
        <div className="flex items-center space-x-3">
          {/* Avatar badge — MOBILE ONLY. On desktop the full-body hero avatar
              already shows Isabella's animated face, so a duplicate badge here
              would confuse users and (when it mirrors the D-ID stream) makes
              the page feel like two competing avatars. */}
          <div
            className={`relative h-12 w-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
              headerIsSpeaking
                ? 'border-champagne-gold shadow-[0_0_22px_rgba(212,175,55,0.7)]'
                : 'border-champagne-gold/50'
            }`}
            style={{ background: '#ccd9d5', flex: '0 0 auto' }}
          >
            {/* Still photo fallback — face-cropped, shown until live D-ID stream attaches */}
            <img
              src={ISABELLA_PORTRAIT_URL}
              alt="Isabella"
              className="absolute inset-0 w-full h-full"
              style={{
                objectFit: 'cover',
                objectPosition: 'center 35%',
                opacity: headerIsSpeaking && hasHeaderStream ? 0 : 1,
                transition: 'opacity 0.4s ease-in-out',
              }}
            />
            {/* Live animated head — mirrors the processed hero D-ID canvas, not raw video */}
            <canvas
              ref={headerCanvasRef}
              className="absolute inset-0 w-full h-full"
              style={{
                objectFit: 'cover',
                objectPosition: 'center 35%',
                opacity: headerIsSpeaking && hasHeaderStream ? 1 : 0,
                transition: 'opacity 0.4s ease-in-out',
                background: 'transparent',
              }}
            />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-soft-white">Isabella</h3>
            <p className="text-xs text-soft-white/60">AI Brand Ambassador</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="px-3 py-1.5 rounded-full bg-soft-white/10 hover:bg-soft-white/20 transition-colors flex items-center gap-1.5" title="Start a fresh conversation">
            <RotateCcw className="w-4 h-4 text-soft-white" />
            <span className="text-xs text-soft-white font-medium">New</span>
          </button>
          
          {/* Custom Language Selector */}
          <div className="relative" ref={languageMenuRef}>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowLanguageMenu(!showLanguageMenu);
              }}
              className="p-2 rounded-full bg-soft-white/10 hover:bg-soft-white/20 transition-colors flex items-center gap-1" 
              title="Chat Language"
              type="button"
            >
              <Globe className="w-4 h-4 text-soft-white" />
              <span className="text-xs text-soft-white/70">
                {LANGUAGES.find(l => l.code === selectedLanguage)?.flag}
              </span>
            </button>
            
            {/* Language Dropdown Menu */}
            {showLanguageMenu && (
              <div 
                className="absolute right-0 top-full mt-2 z-[9999] bg-deep-navy/95 backdrop-blur-sm border border-soft-white/20 rounded-lg shadow-xl min-w-[160px] py-1"
                style={{ position: 'absolute' }}
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedLanguage(lang.code);
                      setShowLanguageMenu(false);
                      toast({
                        title: "Language Changed",
                        description: `Chat language set to ${lang.label}`,
                      });
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-left text-soft-white hover:bg-soft-white/20 transition-colors ${
                      selectedLanguage === lang.code ? 'bg-soft-white/30 font-medium' : ''
                    }`}
                    type="button"
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="text-sm">{lang.label}</span>
                    {selectedLanguage === lang.code && <Check className="w-4 h-4 ml-auto text-champagne-gold" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <button onClick={() => setIsMuted(!isMuted)} className="p-2 rounded-full bg-soft-white/10 hover:bg-soft-white/20 transition-colors" title={isMuted ? "Unmute" : "Mute"}>
            {isMuted ? <VolumeX className="w-4 h-4 text-soft-white" /> : <Volume2 className="w-4 h-4 text-soft-white" />}
          </button>
          
          {/* Speak / Send toggle pill button */}
          {isListening ? (
            <button
              onClick={async () => { const spokenText = await stopListening(); if (spokenText) sendMessage(spokenText); }}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-champagne-gold text-charcoal font-medium text-xs transition-all hover:bg-champagne-gold/90 shadow-lg"
              title="Send voice message"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          ) : (
            <button
              onClick={toggleMic}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-soft-white/10 hover:bg-soft-white/20 text-soft-white text-xs transition-colors"
              title="Click to speak"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Speak</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(100% - 128px)', minHeight: '200px', overscrollBehavior: 'contain' }}>
        {messages.length === 0 && !initialMessage && !isLoading && (
          <div className="flex justify-start" data-testid="isabella-opener">
            <div className="max-w-[88%] rounded-xl bg-soft-white/10 p-3 text-soft-white mr-4">
              <p className="text-sm leading-relaxed">{opener.opener}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {opener.chips.map(chip => (
                  <button key={chip} type="button" onClick={() => sendMessageRef.current?.(chip)} className="rounded-full border border-champagne-gold/50 px-3 py-1.5 text-xs text-champagne-gold transition-colors hover:bg-champagne-gold/15">{chip}</button>
                ))}
              </div>
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-xl p-3 ${message.sender === 'user' ? 'bg-soft-white/20 text-soft-white ml-4' : 'bg-soft-white/10 text-soft-white mr-4'}`}>
              <p className="text-sm whitespace-pre-wrap">{message.text}</p>
              {message.attachmentNames && message.attachmentNames.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {message.attachmentNames.map((n, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-champagne-gold/20 text-champagne-gold text-[10px]">
                      <FileText className="w-3 h-3" />{n}
                    </span>
                  ))}
                </div>
              )}
              {message.report && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => downloadAssessmentReport(message.report!)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-champagne-gold text-charcoal text-xs font-medium hover:bg-champagne-gold/90 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF report
                  </button>
                  <button
                    onClick={async () => {
                      const email = window.prompt('Enter your email and I will send the PDF report:');
                      if (!email) return;
                      try {
                        const pdf_base64 = assessmentReportToBase64(message.report!);
                        const filename = assessmentReportFilename(message.report!);
                        const { data, error } = await supabase.functions.invoke('email-assessment-report', {
                          body: {
                            email: email.trim(),
                            report_type: message.report!.type,
                            pdf_base64,
                            filename,
                          },
                        });
                        if (error || !(data as any)?.success) throw new Error((data as any)?.error || error?.message || 'Send failed');
                        toast({ title: 'Sent', description: `PDF emailed to ${email.trim()}.` });
                      } catch (e: any) {
                        toast({ title: 'Email failed', description: e?.message || 'Could not send the report.', variant: 'destructive' });
                      }
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soft-white/10 text-soft-white text-xs font-medium hover:bg-soft-white/20 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Email PDF to me
                  </button>
                </div>
              )}
              {/* Video cards — show pre-selected clips to avoid repeats */}
              {message.selectedVideoIds && message.selectedVideoIds.length > 0 && (
                <div className="mt-3 flex flex-col gap-2">
                  {message.selectedVideoIds.map(vid => {
                    const allVids = [...VIDEO_CATEGORIES.flatMap(c => c.videos)];
                    const video = allVids.find(v => v.id === vid);
                    return video ? <VideoCard key={video.id} video={video} /> : null;
                  })}
                </div>
              )}
              <p className="text-xs opacity-70 mt-1">{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
        ))}
        
        {/* Phase indicator */}
        {conversationPhase !== 'idle' && (
          <div className="flex justify-start">
            <div className={`rounded-xl p-3 mr-4 border transition-all duration-300 ${
              conversationPhase === 'processing' ? 'bg-champagne-gold/20 border-champagne-gold/30' 
              : conversationPhase === 'ai_speaking' ? 'bg-soft-purple/20 border-soft-purple/30'
              : 'bg-red-500/20 border-red-500/30'
            }`}>
              <div className="flex items-center gap-2">
                {conversationPhase === 'listening' && (
                  <>
                    <div className="flex gap-1">
                      {[0, 150, 300].map(delay => (
                        <div key={delay} className="h-2 w-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: `${delay}ms` }} />
                      ))}
                    </div>
                    <span className="text-sm text-red-400">{interimTranscript || finalTranscript || t('chat.listening') || 'Listening...'}</span>
                  </>
                )}
                {conversationPhase === 'processing' && (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-champagne-gold" />
                    <span className="text-sm text-champagne-gold">{t('chat.thinking') || 'Thinking...'}</span>
                  </>
                )}
                {conversationPhase === 'ai_speaking' && (
                  <>
                    <div className="flex gap-0.5">
                      {[0, 100, 200, 300, 400].map((delay, i) => (
                        <div key={delay} className={`w-1 bg-soft-purple rounded-full animate-pulse`} style={{ height: [12, 16, 8, 16, 12][i], animationDelay: `${delay}ms` }} />
                      ))}
                    </div>
                    <span className="text-sm text-soft-purple">{t('chat.isabellaSpeaking') || 'Isabella speaking...'}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        
        {isLoading && conversationPhase === 'idle' && (
          <div className="flex justify-start">
            <div className="bg-soft-white/10 rounded-xl p-3 mr-4">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-soft-white" />
                <span className="text-sm text-soft-white">{t('chat.thinking')}</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 pt-2 pb-3 border-t border-soft-white/10 bg-soft-white/5 backdrop-blur">
        {emailInputMode && (
          <p className="mb-1 pl-1 text-xs text-champagne-gold">Please type your email address below</p>
        )}
        {!emailInputMode && !isListening && inputText && !messages.length && (
          <p className="mb-1 pl-1 text-left text-xs text-champagne-gold animate-pulse">Tap the gold arrow to send your message</p>
        )}
        {!emailInputMode && !isListening && !inputText && messages.length === 0 && (
          <p className="mb-1 pl-1 text-left text-xs text-soft-white/50">Click "Speak" above or type below</p>
        )}
        {!emailInputMode && isListening && (
          <p className="mb-1 pl-1 text-left text-xs text-champagne-gold animate-pulse">Speak now — tap "Send" when ready</p>
        )}
        {pendingAttachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {pendingAttachments.map((a, i) => (
              <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-champagne-gold/20 text-champagne-gold text-[11px]">
                {a.mime_type.startsWith('image/') ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                {a.name || a.mime_type}
                <button type="button" onClick={() => setPendingAttachments(prev => prev.filter((_, j) => j !== i))} className="ml-1 hover:text-soft-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,application/pdf,.txt,.md,.csv,.doc,.docx"
          className="hidden"
          onChange={(e) => { handleFiles(e.target.files); if (fileInputRef.current) fileInputRef.current.value = ''; }}
        />
        <form onSubmit={handleSubmit} className="mt-0 flex w-full items-end gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-soft-white/10 hover:bg-soft-white/20 text-soft-white transition-colors disabled:opacity-40"
            title="Attach meal diary, PDF, or screenshot"
            aria-label="Attach file"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <div className="relative w-full min-w-0">
            <Input
              type={emailInputMode ? "email" : "text"}
              value={isListening && !emailInputMode ? (finalTranscript + ' ' + interimTranscript).trim() : inputText}
              onChange={(e) => (!isListening || emailInputMode) && setInputText(e.target.value)}
              placeholder={emailInputMode ? "your@email.com" : (isListening ? (t('chat.listening') || 'Listening...') : t('chat.placeholder'))}
              className={`h-12 w-full pr-14 bg-soft-white/10 border-soft-white/20 text-soft-white placeholder:text-soft-white/50 focus:border-champagne-gold focus:ring-champagne-gold ${emailInputMode ? 'ring-2 ring-champagne-gold/50' : ''}`}
              disabled={isLoading || (isListening && !emailInputMode)}
              autoFocus={emailInputMode}
            />
            <button
              type="submit"
              aria-label="Send message"
              title="Send message"
              disabled={isLoading || (isListening && !emailInputMode) || !inputText.trim()}
              className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-champagne-gold text-charcoal shadow-lg transition-colors hover:bg-champagne-gold/90 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-2 flex-shrink-0 p-2 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
              title="Close chat"
            >
              <X className="w-4 h-4 text-soft-white" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default FullWellnessGeniUI;
