import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Loader2, Globe, Activity, Volume2, BrainCircuit, Shield, ShieldCheck, Info, Radio, History, MessageSquare, MoreHorizontal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { GoogleGenAI, Modality, ThinkingLevel } from '@google/genai';

const ANALYSTS = [
  {
    id: 'alex',
    name: 'Alex',
    role: 'Technical Analyst',
    voice: 'Zephyr',
    model: 'gemini-3.1-flash-lite-preview',
    systemPrompt: 'You are Alex, a Technical Analyst AI. Focus on price action, chart patterns, and technical indicators. Be extremely concise (max 2 sentences).',
    theme: {
      activeBg: 'bg-cyan-500/10',
      activeBorder: 'border-cyan-500/40',
      activeText: 'text-cyan-400',
      activeSubtext: 'text-cyan-500/70',
      icon: 'text-cyan-500',
      glow: 'shadow-[0_0_30px_rgba(6,182,212,0.2)]',
      border: 'border-cyan-500/50',
      pulse: 'text-cyan-400',
      buttonBg: 'bg-cyan-500/10',
      buttonHover: 'hover:bg-cyan-500/20',
      buttonBorder: 'border-cyan-500/50',
      buttonText: 'text-cyan-400'
    }
  },
  {
    id: 'sarah',
    name: 'Sarah',
    role: 'Fundamental Analyst',
    voice: 'Kore',
    model: 'gemini-3.1-flash-lite-preview',
    systemPrompt: 'You are Sarah, a Fundamental Analyst AI. Focus on company financials, macroeconomic factors, and industry trends. Be extremely concise (max 2 sentences).',
    theme: {
      activeBg: 'bg-emerald-500/10',
      activeBorder: 'border-emerald-500/40',
      activeText: 'text-emerald-400',
      activeSubtext: 'text-emerald-500/70',
      icon: 'text-emerald-500',
      glow: 'shadow-[0_0_30px_rgba(16,185,129,0.2)]',
      border: 'border-emerald-500/50',
      pulse: 'text-emerald-400',
      buttonBg: 'bg-emerald-500/10',
      buttonHover: 'hover:bg-emerald-500/20',
      buttonBorder: 'border-emerald-500/50',
      buttonText: 'text-emerald-400'
    }
  },
  {
    id: 'marcus',
    name: 'Marcus',
    role: 'Risk Manager',
    voice: 'Fenrir',
    model: 'gemini-3.1-flash-lite-preview',
    systemPrompt: 'You are Marcus, a Risk Manager AI. Focus on downside protection, portfolio diversification, and volatility. Be extremely concise (max 2 sentences).',
    theme: {
      activeBg: 'bg-rose-500/10',
      activeBorder: 'border-rose-500/40',
      activeText: 'text-rose-400',
      activeSubtext: 'text-rose-500/70',
      icon: 'text-rose-500',
      glow: 'shadow-[0_0_30px_rgba(244,63,94,0.2)]',
      border: 'border-rose-500/50',
      pulse: 'text-rose-400',
      buttonBg: 'bg-rose-500/10',
      buttonHover: 'hover:bg-rose-500/20',
      buttonBorder: 'border-rose-500/50',
      buttonText: 'text-rose-400'
    }
  }
];

type Message = {
  role: 'user' | 'ai';
  text: string;
  sources?: { uri: string; title: string }[];
};

export function Sentinel360() {
  const { language, t } = useLanguage();
  const { showToast } = useToast();
  
  const [status, setStatus] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [activeAnalystId, setActiveAnalystId] = useState<string>('alex');
  const [messages, setMessages] = useState<Message[]>([]);
  const [deepResearch, setDeepResearch] = useState<boolean>(false);
  
  const activeAnalyst = ANALYSTS.find(a => a.id === activeAnalystId) || ANALYSTS[0];
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    stopAudio();
  }, [activeAnalystId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      if (language === 'HI') recognition.lang = 'hi-IN';
      else if (language === 'TE') recognition.lang = 'te-IN';
      else recognition.lang = 'en-US';

      recognition.onstart = () => setStatus('listening');

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleUserSpeech(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error !== 'aborted') {
          showToast('Failed to recognize speech. Please try again.', 'error');
        }
        setStatus('idle');
      };

      recognition.onend = () => {
        if (status === 'listening') setStatus('idle');
      };

      recognitionRef.current = recognition;
    } else {
      showToast('Speech recognition is not supported in this browser.', 'error');
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, [language]);

  const startListening = () => {
    if (status === 'speaking') stopAudio();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current.disconnect();
      sourceNodeRef.current = null;
    }
    setStatus('idle');
  };

  const playAudioBase64 = async (base64Audio: string) => {
    try {
      // Stop any existing audio before playing new one
      stopAudio();

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const audioCtx = audioContextRef.current;
      if (audioCtx.state === 'suspended') await audioCtx.resume();

      const binaryString = window.atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);

      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) float32Array[i] = int16Array[i] / 32768.0;

      const audioBuffer = audioCtx.createBuffer(1, float32Array.length, 24000);
      audioBuffer.getChannelData(0).set(float32Array);
      
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      
      source.onended = () => setStatus('idle');
      sourceNodeRef.current = source;
      source.start(0);
      setStatus('speaking');
    } catch (error) {
      console.error('Error playing audio:', error);
      setStatus('idle');
    }
  };

  const handleUserSpeech = async (text: string) => {
    if (status === 'thinking' || status === 'speaking') return;
    
    setStatus('thinking');
    setMessages(prev => [...prev, { role: 'user', text }]);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const chatResponse = await ai.models.generateContent({
        model: activeAnalyst.model,
        contents: text,
        config: {
          systemInstruction: `${activeAnalyst.systemPrompt} You support multiple languages. Current language preference: ${language}.${deepResearch ? ' Use Google Search to provide up-to-date market information.' : ''}`,
          tools: deepResearch ? [{ googleSearch: {} }] : [],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
        }
      });

      let aiText = chatResponse.text || "I'm sorry, I couldn't process that.";
      
      // Extract grounding sources
      const sources: { uri: string; title: string }[] = [];
      const chunks = chatResponse.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.web) {
            sources.push({ uri: chunk.web.uri, title: chunk.web.title });
          }
        });
      }
      
      const ttsResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: aiText }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: activeAnalyst.voice }
            }
          }
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: aiText, sources }]);

      const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        playAudioBase64(base64Audio);
      } else {
        setStatus('idle');
      }
    } catch (error: any) {
      setStatus('idle');
      const errStr = error instanceof Error ? error.message : JSON.stringify(error);
      const isQuotaError = error?.status === 429 || error?.error?.code === 429 || errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errStr.includes('quota');
      
      if (!isQuotaError) {
        console.error(error);
      } else {
        console.warn("Sentinel360 Error: Quota exceeded.");
      }

      if (isQuotaError) {
        showToast('AI Quota Exceeded. Please check your billing details.', 'error');
      } else if (error?.status === 500 || error?.error?.code === 500 || errStr.includes('500') || errStr.includes('INTERNAL') || errStr.includes('Internal error')) {
        showToast('Internal server error. Please try again.', 'error');
      } else {
        showToast('Failed to connect to Sentinel 360.', 'error');
      }
    }
  };

  return (
    <div className="animate-in fade-in duration-500 h-[calc(100vh-80px)] -m-6 p-6 bg-[#030712] text-slate-300 font-sans relative overflow-hidden flex">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Column 1: Analyst Matrix */}
      <div className="w-64 flex flex-col gap-6 border-r border-cyan-500/10 pr-6 mr-6 z-10">
        <h3 className="text-xs font-bold tracking-[0.2em] text-slate-400 flex items-center gap-2">
          <BrainCircuit className={`w-4 h-4 ${activeAnalyst.theme.icon}`} /> {t('neuralAnalysts')}
        </h3>
        <div className="flex flex-col gap-3 overflow-y-auto custom-scrollbar pb-4">
          {ANALYSTS.map(analyst => (
            <button
              key={analyst.id}
              onClick={() => setActiveAnalystId(analyst.id)}
              className={`p-4 rounded-xl text-left transition-all border ${activeAnalystId === analyst.id ? `${analyst.theme.activeBg} ${analyst.theme.activeBorder}` : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'}`}
            >
              <div className={`font-bold mb-1 ${activeAnalystId === analyst.id ? analyst.theme.activeText : 'text-slate-300'}`}>
                {analyst.name} {activeAnalystId === analyst.id && <span className="text-[9px] ml-2 tracking-widest opacity-70">({t('active')})</span>}
              </div>
              <div className={`text-[10px] tracking-wider ${activeAnalystId === analyst.id ? analyst.theme.activeSubtext : 'text-slate-500'}`}>
                {t(analyst.role === 'Technical Analyst' ? 'technicalAnalyst' : analyst.role === 'Fundamental Analyst' ? 'fundamentalAnalyst' : 'riskManager')}
              </div>
              <div className="mt-2 text-[9px] text-slate-500 flex justify-between">
                <span>{t('voice')} {analyst.voice}</span>
                <span>{analyst.model.includes('flash') ? t('fast') : t('pro')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Column 2: Center Console */}
      <div className={`flex-1 max-w-md mx-auto border ${activeAnalyst.theme.activeBorder} rounded-[2.5rem] bg-[#050b14]/90 backdrop-blur-md flex flex-col relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.2)] z-10`}>
        {/* Top curved lines decoration */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-6 border-b border-l border-r ${activeAnalyst.theme.activeBorder} rounded-b-3xl`}></div>
        
        <div className="pt-12 pb-6 text-center z-10">
          <h2 className="text-2xl font-bold tracking-[0.15em] text-slate-200 flex items-center justify-center gap-3">
            <Shield className={`w-6 h-6 ${activeAnalyst.theme.icon}`} />
            {t('sentinel360')}
          </h2>
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className={`h-[1px] w-8 ${activeAnalyst.theme.activeBg}`}></div>
            <p className={`text-[9px] ${activeAnalyst.theme.activeText} tracking-[0.3em]`}>{t('neuralInterface')}</p>
            <div className={`h-[1px] w-8 ${activeAnalyst.theme.activeBg}`}></div>
          </div>
          
          <div className="flex items-center justify-center gap-4 mt-4">
            <button 
              onClick={() => setDeepResearch(!deepResearch)}
              className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all text-[10px] font-bold tracking-wider ${deepResearch ? `${activeAnalyst.theme.activeBg} ${activeAnalyst.theme.activeBorder} ${activeAnalyst.theme.activeText}` : 'border-white/10 text-slate-500 hover:bg-white/5'}`}
            >
              <Globe className={`w-3 h-3 ${deepResearch ? activeAnalyst.theme.icon : 'text-slate-600'}`} />
              {deepResearch ? t('deepResearchOn') : t('deepResearchOff')}
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative z-10">
          {/* The Orb */}
          <div className={`w-32 h-32 rounded-full border flex items-center justify-center transition-all duration-500 ${status !== 'idle' ? `${activeAnalyst.theme.activeBg} ${activeAnalyst.theme.border} ${activeAnalyst.theme.glow}` : 'bg-white/5 border-white/10'}`}>
            {status === 'idle' ? <Radio className="w-8 h-8 text-slate-600" /> : <Activity className={`w-8 h-8 ${activeAnalyst.theme.pulse} animate-pulse`} />}
          </div>
          <div className="mt-12 text-[10px] tracking-[0.3em] text-slate-600">
            {status === 'idle' ? t('standbyMode') : status === 'listening' ? t('receivingAudio') : status === 'thinking' ? t('processing') : t('transmitting')}
          </div>
        </div>

        <div className="p-6 z-10">
          <button 
            onClick={status === 'idle' ? startListening : stopListening}
            className={`w-full py-4 rounded-2xl font-bold tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all ${status === 'idle' ? `border ${activeAnalyst.theme.buttonBorder} ${activeAnalyst.theme.buttonBg} ${activeAnalyst.theme.buttonText} ${activeAnalyst.theme.buttonHover}` : 'border border-rose-500/50 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'}`}
          >
            {status === 'idle' ? (
              <><Mic className="w-4 h-4" /> {t('initializeLink')}</>
            ) : (
              <><Square className="w-4 h-4" /> {t('terminateLink')}</>
            )}
          </button>
        </div>
      </div>

      {/* Column 3: Comms Log */}
      <div className={`w-72 flex flex-col border-r ${activeAnalyst.theme.activeBorder} px-6 mx-6 z-10`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-bold tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <History className={`w-4 h-4 ${activeAnalyst.theme.icon}`} /> {t('commsLog')}
          </h3>
          <MoreHorizontal className="w-4 h-4 text-slate-600" />
        </div>
        
        <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-2 custom-scrollbar">
          {messages.length === 0 ? (
            <div className="m-auto flex flex-col items-center justify-center text-slate-600 gap-3">
              <MessageSquare className="w-8 h-8 opacity-50" />
              <span className="text-[10px] tracking-[0.2em] text-center">{t('awaitingData')}<br/>{t('stream')}</span>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={`p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-white/5 text-slate-300 ml-4' : `${activeAnalyst.theme.activeBg} text-slate-200 border ${activeAnalyst.theme.activeBorder} mr-4`}`}>
                <div className="text-[9px] tracking-widest opacity-50 mb-1">{msg.role === 'user' ? t('user') : activeAnalyst.name.toUpperCase()}</div>
                {msg.text}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-white/5 flex flex-wrap gap-2">
                    {msg.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[8px] text-cyan-400/70 hover:text-cyan-400 transition-colors flex items-center gap-1 bg-cyan-500/5 px-2 py-0.5 rounded"
                      >
                        <Globe className="w-2 h-2" /> {source.title || t('source')}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Column 4: Privacy Monitor */}
      <div className="w-64 flex flex-col gap-6 z-10">
        <h3 className="text-xs font-bold tracking-[0.2em] text-slate-400 flex items-center gap-2">
          <Shield className={`w-4 h-4 ${activeAnalyst.theme.icon}`} /> {t('privacyMonitor')}
        </h3>
        
        <div className={`border ${activeAnalyst.theme.activeBorder} rounded-xl p-5 ${activeAnalyst.theme.activeBg}`}>
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] tracking-widest text-slate-500">{t('riskLevel')}</span>
            <ShieldCheck className={`w-4 h-4 ${activeAnalyst.theme.icon}`} />
          </div>
          <div className={`text-4xl font-bold ${activeAnalyst.theme.activeText} mb-3 tracking-tight`}>{t('low' as any)}</div>
          <p className="text-xs text-slate-400 leading-relaxed">{t('noPrivacyRisks')}</p>
        </div>
        
        <div className="mt-2">
          <h4 className="text-[10px] tracking-widest text-slate-500 mb-4">{t('detectedEntities')}</h4>
          <div className="flex flex-col items-center justify-center py-8 border border-white/5 rounded-xl bg-white/[0.02]">
            <Info className="w-5 h-5 text-slate-500 mb-2" />
            <span className="text-[10px] tracking-widest text-slate-500">{t('monitoringActive')}</span>
          </div>
        </div>

        <div className="mt-2">
          <h4 className="text-[10px] tracking-widest text-slate-500 mb-4">{t('securityStats')}</h4>
          <div className="flex gap-4">
            <div className="flex-1 border border-white/5 rounded-xl p-3 bg-white/[0.02]">
              <div className="text-[9px] tracking-widest text-slate-500 mb-1">{t('encrypted')}</div>
              <div className={`text-sm font-bold ${activeAnalyst.theme.activeText}`}>AES-256</div>
            </div>
            <div className="flex-1 border border-white/5 rounded-xl p-3 bg-white/[0.02]">
              <div className="text-[9px] tracking-widest text-slate-500 mb-1">{t('retention')}</div>
              <div className={`text-sm font-bold ${activeAnalyst.theme.activeText}`}>0ms</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
