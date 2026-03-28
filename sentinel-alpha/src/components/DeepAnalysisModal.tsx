import React, { useState, useEffect } from 'react';
import { X, Bot, Loader2, Send, BrainCircuit, User, Zap } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import Markdown from 'react-markdown';

interface DeepAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  stockId: string;
}

export function DeepAnalysisModal({ isOpen, onClose, stockId }: DeepAnalysisModalProps) {
  const { t, language } = useLanguage();
  const { profile } = useUser();
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const generateInitialAnalysis = async () => {
    setHasStarted(true);
    setIsLoading(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Perform a deep, structured financial analysis for the stock symbol: ${stockId}. 
      The user has a ${profile.riskLevel} risk profile and a ${profile.style} investment style. Their primary goal is ${profile.goal}.
      
      Provide the analysis in Markdown format with the following sections:
      1. Technical Landscape (patterns, indicators)
      2. Quantitative Sentiment (institutional flow, social sentiment)
      3. Risk/Reward Profile (upside target, stop loss, Sharpe ratio)
      4. Strategic Recommendation (phased entry, scaling, etc.)
      
      Keep the tone professional, institutional-grade, and authoritative. Use the current language preference: ${language}.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      const initialAnalysis = response.text || t('deepAnalysisError');
      setMessages([{ role: 'assistant', content: initialAnalysis }]);
    } catch (error: any) {
      console.error('Deep analysis error:', error);
      const errStr = error instanceof Error ? error.message : JSON.stringify(error);
      if (errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errStr.includes('quota')) {
        setMessages([{ role: 'assistant', content: t('aiQuotaExceeded') }]);
      } else {
        setMessages([{ role: 'assistant', content: t('deepAnalysisError') }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    const newMessages: { role: 'user' | 'assistant', content: string }[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const chatHistory = newMessages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: chatHistory,
        config: {
          systemInstruction: `You are a high-reasoning financial AI assistant. You are currently discussing a deep analysis of ${stockId}. 
          The user's profile: Risk=${profile.riskLevel}, Style=${profile.style}, Goal=${profile.goal}.
          Provide concise, data-driven, and professional answers. Use the current language preference: ${language}.`
        }
      });
      
      const aiResponse = response.text || t('supportError');
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error: any) {
      console.error('Chat error:', error);
      const errStr = error instanceof Error ? error.message : JSON.stringify(error);
      if (errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errStr.includes('quota')) {
        setMessages(prev => [...prev, { role: 'assistant', content: t('aiQuotaExceeded') }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: t('deepAnalysisError') }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-3xl h-[80vh] rounded-[2rem] border-white/10 flex flex-col overflow-hidden shadow-2xl shadow-indigo-500/20">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
              <Bot className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">{t('marketChatgpt') || "Market ChatGPT"}</h2>
              <p className="text-sm text-slate-400">{t('deepAnalysisFor') || "Deep Structured Analysis for"} {stockId}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!hasStarted ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-10">
              <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 mb-6 shadow-[0_0_30px_rgba(99,102,241,0.1)]">
                <BrainCircuit className="w-10 h-10 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('deepAnalysisReady')}</h3>
              <p className="text-slate-400 max-w-md mb-8">
                {t('requestComprehensiveAnalysis')} {stockId} {t('tailoredToRiskProfile')}
              </p>
              <button
                onClick={generateInitialAnalysis}
                className="px-8 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-xl shadow-indigo-500/20"
              >
                <Zap className="w-5 h-5" />
                {t('startDeepAnalysis')}
              </button>
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div key={idx} className={cn("flex gap-4", msg.role === 'user' ? "flex-row-reverse" : "")}>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    msg.role === 'user' ? "bg-purple-500/20 text-purple-400" : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                  )}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <BrainCircuit className="w-5 h-5" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] rounded-2xl p-5",
                    msg.role === 'user' 
                      ? "bg-purple-500/10 border border-purple-500/20 text-white" 
                      : "bg-black/40 border border-white/5 text-slate-200 prose prose-invert prose-sm"
                  )}>
                    {msg.role === 'user' ? (
                      msg.content
                    ) : (
                      <div className="markdown-body">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-5 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                    <span className="text-sm text-slate-400">{t('analyzing') || "Analyzing..."}</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/10 bg-white/5">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('askFollowUp') || "Ask a follow-up question..."}
              className="w-full bg-black/40 border border-white/10 rounded-xl pl-4 pr-12 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 disabled:text-slate-500 text-white flex items-center justify-center transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
