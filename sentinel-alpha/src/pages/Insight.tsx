import React, { useState, useRef, useEffect, useMemo } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { ChartCard } from '../components/ChartCard';
import { ArrowLeft, Mic, BrainCircuit, TrendingUp, TrendingDown, AlertTriangle, Lightbulb, History, BarChart2, Square, Loader2, ShoppingCart, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { useUser } from '../contexts/UserContext';
import { cn } from '../lib/utils';
import { BuyModal } from '../components/BuyModal';
import { WhyNowCard } from '../components/WhyNowCard';
import { ScenarioCard, ScenarioType } from '../components/ScenarioCard';
import { HistoricalPerformance } from '../components/HistoricalPerformance';
import { PatternCard } from '../components/PatternCard';
import { ProfilePanel } from '../components/ProfilePanel';
import { DeepAnalysisModal } from '../components/DeepAnalysisModal';
import { MarketVideoEngine } from '../components/MarketVideoEngine';

interface InsightProps {
  stockId: string;
  onBack: () => void;
}

export function Insight({ stockId, onBack }: InsightProps) {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const { profile } = useUser();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isDeepAnalysisOpen, setIsDeepAnalysisOpen] = useState(false);
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [hasRequestedInsight, setHasRequestedInsight] = useState(true);
  const [insightData, setInsightData] = useState<any>(null);
  const aiData = useMemo(() => {
    if (language === 'HI') {
      return {
        verdict: "खरीदें",
        confidence: 87,
        explanation: `आपके ${profile.riskLevel} जोखिम प्रोफ़ाइल और ${profile.style} शैली के आधार पर, ${stockId} एक आकर्षक अवसर प्रस्तुत करता है। मजबूत संस्थागत संचय और सकारात्मक गति संकेतकों द्वारा समर्थित, स्टॉक ने हाल की बाजार स्थितियों में मजबूत लचीलापन दिखाया है।`,
        whyNow: "प्रमुख प्रतिरोध स्तरों के ऊपर ब्रेकआउट के साथ हालिया आय बीट तत्काल उल्टा क्षमता का सुझाव देती है।",
        pattern: {
          name: "बुल फ्लैग ब्रेकआउट",
          confidence: 82,
          explanation: "एक निरंतरता पैटर्न जो पिछले ऊपर की ओर प्रवृत्ति फिर से शुरू होने से पहले एक संक्षिप्त ठहराव का संकेत देता है।",
          successRate: "76%"
        },
        scenarios: [
          {
            type: "तेजी",
            probability: 65,
            expectedMove: "+12%",
            explanation: "मजबूत आय वृद्धि और बाजार हिस्सेदारी विस्तार स्टॉक को नई ऊंचाइयों पर ले जाता है।",
            action: "गिरावट पर स्थिति में जोड़ें"
          },
          {
            type: "तटस्थ",
            probability: 25,
            expectedMove: "+2%",
            explanation: "बाजार समेकन और सेक्टर रोटेशन स्टॉक को रेंज-बाउंड रखते हैं।",
            action: "वर्तमान स्थिति बनाए रखें"
          },
          {
            type: "मंदी",
            probability: 10,
            expectedMove: "-8%",
            explanation: "मैक्रोइकॉनॉमिक हेडविंड्स या सेक्टर-विशिष्ट नियामक चिंताएं अल्पकालिक पुलबैक का कारण बनती हैं।",
            action: "स्टॉप लॉस को कड़ा करें"
          }
        ],
        evidence: [
          { label: "प्रवृत्ति संरेखण", value: "तेजी", color: "emerald", icon: TrendingUp },
          { label: "वॉल्यूम उछाल", value: "मजबूत", color: "indigo", icon: BarChart2 },
          { label: "अस्थिरता", value: "स्थिर", color: "amber", icon: AlertTriangle }
        ]
      };
    } else if (language === 'TE') {
      return {
        verdict: "కొనుగోలు",
        confidence: 87,
        explanation: `మీ ${profile.riskLevel} రిస్క్ ప్రొఫైల్ మరియు ${profile.style} శైలి ఆధారంగా, ${stockId} ఒక ఆకర్షణీయమైన అవకాశాన్ని అందిస్తుంది. బలమైన సంస్థాగత సేకరణ మరియు సానుకూల మొమెంటం సూచికల మద్దతుతో, స్టాక్ ఇటీవలి మార్కెట్ పరిస్థితులలో బలమైన స్థితిస్థాపకతను చూపింది.`,
        whyNow: "కీలక నిరోధక స్థాయిల పైన బ్రేక్అవుట్‌తో కలిపి ఇటీవలి ఆదాయాల బీట్ తక్షణ అప్‌సైడ్ సామర్థ్యాన్ని సూచిస్తుంది.",
        pattern: {
          name: "బుల్ ఫ్లాగ్ బ్రేక్అవుట్",
          confidence: 82,
          explanation: "మునుపటి పైకి ట్రెండ్ తిరిగి ప్రారంభం కావడానికి ముందు క్లుప్త విరామాన్ని సూచించే కొనసాగింపు నమూనా.",
          successRate: "76%"
        },
        scenarios: [
          {
            type: "బుల్లిష్",
            probability: 65,
            expectedMove: "+12%",
            explanation: "బలమైన ఆదాయాల వృద్ధి మరియు మార్కెట్ వాటా విస్తరణ స్టాక్‌ను కొత్త గరిష్టాలకు నడిపిస్తాయి.",
            action: "తగ్గుదలపై స్థానానికి జోడించండి"
          },
          {
            type: "న్యూట్రల్",
            probability: 25,
            expectedMove: "+2%",
            explanation: "మార్కెట్ కన్సాలిడేషన్ మరియు సెక్టార్ రొటేషన్ స్టాక్‌ను రేంజ్-బౌండ్‌లో ఉంచుతాయి.",
            action: "ప్రస్తుత స్థానాన్ని కొనసాగించండి"
          },
          {
            type: "బేరిష్",
            probability: 10,
            expectedMove: "-8%",
            explanation: "మాక్రో ఎకనామిక్ ప్రతికూలతలు లేదా సెక్టార్-నిర్దిష్ట నియంత్రణ ఆందోళనలు స్వల్పకాలిక పుల్‌బ్యాక్‌కు కారణమవుతాయి.",
            action: "స్టాప్ లాస్‌లను కఠినతరం చేయండి"
          }
        ],
        evidence: [
          { label: "ట్రెండ్ అమరిక", value: "బుల్లిష్", color: "emerald", icon: TrendingUp },
          { label: "వాల్యూమ్ పెరుగుదల", value: "బలమైన", color: "indigo", icon: BarChart2 },
          { label: "అస్థిరత", value: "స్థిరమైన", color: "amber", icon: AlertTriangle }
        ]
      };
    }
    
    return {
      verdict: "BUY",
      confidence: 87,
      explanation: `Based on your ${profile.riskLevel} risk profile and ${profile.style} style, ${stockId} presents a compelling opportunity. The stock has shown strong resilience in recent market conditions, supported by robust institutional accumulation and positive momentum indicators.`,
      whyNow: "Recent earnings beat combined with a breakout above key resistance levels suggests immediate upside potential.",
      pattern: {
        name: "Bull Flag Breakout",
        confidence: 82,
        explanation: "A continuation pattern indicating a brief pause before the previous upward trend resumes.",
        successRate: "76%"
      },
      scenarios: [
        {
          type: "Bullish",
          probability: 65,
          expectedMove: "+12%",
          explanation: "Strong earnings growth and market share expansion drive the stock to new highs.",
          action: "Add to position on dips"
        },
        {
          type: "Neutral",
          probability: 25,
          expectedMove: "+2%",
          explanation: "Market consolidation and sector rotation keep the stock range-bound.",
          action: "Hold current position"
        },
        {
          type: "Bearish",
          probability: 10,
          expectedMove: "-8%",
          explanation: "Macroeconomic headwinds or sector-specific regulatory concerns cause a short-term pullback.",
          action: "Tighten stop losses"
        }
      ],
      evidence: [
        { label: "Trend Alignment", value: "BULLISH", color: "emerald", icon: TrendingUp },
        { label: "Volume Surge", value: "STRONG", color: "indigo", icon: BarChart2 },
        { label: "Volatility", value: "STABLE", color: "amber", icon: AlertTriangle }
      ]
    };
  }, [language, profile.riskLevel, profile.style, stockId]);

  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);

  // Generate AI Insight on demand
  const generateInsight = async () => {
    setHasRequestedInsight(true);
    setIsGeneratingInsight(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("API Key missing");
      
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `
        Analyze the stock ${stockId} for a user with the following profile:
        - Risk Level: ${profile.riskLevel}
        - Investment Style: ${profile.style}
        - Primary Goal: ${profile.goal}

        Provide a detailed decision intelligence report in JSON format with the following structure:
        {
          "verdict": "BUY" | "WATCH" | "AVOID",
          "confidence": number,
          "explanation": "Detailed explanation tailored to the user's profile",
          "whyNow": "2-3 line explanation of why the stock is moving right now based on trend, volume, and sentiment",
          "pattern": {
            "name": "e.g. Bull Flag Breakout",
            "confidence": number,
            "explanation": "Simple explanation of the pattern",
            "successRate": "e.g. 72%"
          },
          "scenarios": [
            {
              "type": "Bullish",
              "probability": number,
              "expectedMove": "e.g. +15%",
              "explanation": "Reasoning for this scenario",
              "action": "Suggested action"
            },
            {
              "type": "Neutral",
              "probability": number,
              "expectedMove": "e.g. +2%",
              "explanation": "Reasoning for this scenario",
              "action": "Suggested action"
            },
            {
              "type": "Bearish",
              "probability": number,
              "expectedMove": "e.g. -10%",
              "explanation": "Reasoning for this scenario",
              "action": "Suggested action"
            }
          ],
          "evidence": [
            { "label": "Trend Alignment", "value": "e.g. BULLISH", "color": "emerald" },
            { "label": "Volume Surge", "value": "e.g. STRONG", "color": "indigo" },
            { "label": "Volatility", "value": "e.g. STABLE", "color": "amber" }
          ]
        }

        Ensure the verdict and scenarios are highly personalized to the user's risk level (${profile.riskLevel}) and style (${profile.style}).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              verdict: { type: Type.STRING },
              confidence: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              whyNow: { type: Type.STRING },
              pattern: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  confidence: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                  successRate: { type: Type.STRING }
                }
              },
              scenarios: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    probability: { type: Type.INTEGER },
                    expectedMove: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    action: { type: Type.STRING }
                  }
                }
              },
              evidence: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.STRING },
                    color: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No text returned from AI");
      const data = JSON.parse(text);
      
      // Map icons to evidence
      const evidenceWithIcons = (data.evidence || []).map((item: any) => ({
        ...item,
        icon: item.label?.includes('Trend') ? TrendingUp : 
              item.label?.includes('Volume') ? BarChart2 : AlertTriangle
      }));

      setInsightData({ ...data, evidence: evidenceWithIcons });
    } catch (error: any) {
      console.error('Insight generation error:', error);
      showToast('Failed to generate AI insights', 'error');
    } finally {
      setIsGeneratingInsight(false);
    }
  };

  // Cleanup audio on unmount and when language changes
  useEffect(() => {
    stopAudio();
    audioBufferRef.current = null;
    
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [language]);

  const stopAudio = () => {
    if (audioSourceRef.current) {
      audioSourceRef.current.stop();
      audioSourceRef.current.disconnect();
      audioSourceRef.current = null;
    }
    setIsPlaying(false);
  };

  const playBuffer = (buffer: AudioBuffer) => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.onended = () => {
      setIsPlaying(false);
      audioSourceRef.current = null;
    };
    source.start();
    audioSourceRef.current = source;
    setIsPlaying(true);
  };

  const handleAudioInsight = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    if (audioBufferRef.current) {
      playBuffer(audioBufferRef.current);
      return;
    }

    setIsLoadingAudio(true);
    try {
      const activeData = insightData || aiData;
      const textToRead = activeData?.explanation || t('defaultExplanation');
      
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 1000));

      const utterance = new SpeechSynthesisUtterance(textToRead);
      
      // Map language to voice
      if (language === 'HI') utterance.lang = 'hi-IN';
      else if (language === 'TE') utterance.lang = 'te-IN';
      else utterance.lang = 'en-US';

      utterance.rate = 0.9;
      utterance.pitch = 1.1;

      utterance.onstart = () => {
        setIsPlaying(true);
        setIsLoadingAudio(false);
      };

      utterance.onend = () => {
        setIsPlaying(false);
      };

      utterance.onerror = (event) => {
        console.error('SpeechSynthesis error:', event);
        setIsPlaying(false);
        setIsLoadingAudio(false);
        showToast('Error playing audio briefing', 'error');
      };

      window.speechSynthesis.speak(utterance);
    } catch (error: any) {
      console.error('Audio generation error:', error);
      showToast('Error generating audio insight', 'error');
      setIsLoadingAudio(false);
    }
  };
  
  // Derived data
  const symbol = stockId;
  const price = 192.45;
  const change = 1.2;
  const activeData = insightData || aiData;
  const confidence = activeData?.confidence || 87;
  const actionType = activeData?.verdict || 'BUY';
  const decision = actionType === 'BUY' ? t('buyAction') : actionType === 'WATCH' ? t('watchAction') : t('avoidAction');

  const getActionColors = () => {
    switch (actionType) {
      case 'BUY': return 'border-emerald-500/30 bg-emerald-500/5';
      case 'WATCH': return 'border-indigo-500/30 bg-indigo-500/5';
      case 'AVOID': return 'border-rose-500/30 bg-rose-500/5';
      default: return 'border-white/10 bg-white/5';
    }
  };

  const getActionGlow = () => {
    switch (actionType) {
      case 'BUY': return 'bg-emerald-500';
      case 'WATCH': return 'bg-indigo-500';
      case 'AVOID': return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };

  const getActionTextGradient = () => {
    switch (actionType) {
      case 'BUY': return 'text-gradient-emerald';
      case 'WATCH': return 'text-gradient-indigo';
      case 'AVOID': return 'text-gradient-rose';
      default: return 'text-white';
    }
  };

  const getActionGlowColor = () => {
    switch (actionType) {
      case 'BUY': return 'rgba(16, 185, 129, 0.3)';
      case 'WATCH': return 'rgba(99, 102, 241, 0.3)';
      case 'AVOID': return 'rgba(244, 63, 94, 0.3)';
      default: return 'rgba(148, 163, 184, 0.3)';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-10 font-sans relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[150px] rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <button 
              onClick={onBack}
              className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all duration-300 mb-4"
            >
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/5 transition-all">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.3em]">{t('backToDashboard')}</span>
            </button>
            
            <div className="flex flex-col">
              <span className="text-[12px] font-black text-indigo-400 uppercase tracking-[0.5em] mb-2 animate-in slide-in-from-left duration-700">{t('deepIntelligenceReport')}</span>
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white leading-[0.85] animate-in slide-in-from-left duration-1000 delay-100">
                {symbol}
              </h1>
              <div className="flex items-center gap-4 mt-6 animate-in fade-in duration-1000 delay-300">
                <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <span className="text-2xl font-black text-white">${price}</span>
                </div>
                <div className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-sm",
                  change >= 0 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                )}>
                  {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {change >= 0 ? '+' : ''}{change}%
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 animate-in slide-in-from-right duration-1000 delay-200">
            <button
              onClick={() => setIsDeepAnalysisOpen(true)}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/30 hover:scale-105 active:scale-95 group"
            >
              <BrainCircuit className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              Deep Analysis
            </button>
            <button
              onClick={() => setIsBuyModalOpen(true)}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-2xl bg-indigo-500 hover:bg-indigo-600 text-white shadow-indigo-500/25 hover:scale-105 active:scale-95"
            >
              <ShoppingCart className="w-5 h-5" />
              {language === 'HI' ? `${symbol} ${t('buySymbol')}` : language === 'TE' ? `${symbol} ${t('buySymbol')}` : `${t('buySymbol')} ${symbol}`}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Main Analysis */}
          <div className="lg:col-span-8 space-y-10">
            {/* Chart Card */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <ChartCard symbol={symbol} price={price} change={change} />
            </div>

            {/* Personalized Market Brain */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <ProfilePanel />
            </div>

            {/* AI Verdict Section */}
            <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                    <Zap className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] block mb-1">{t('aiVerdict')}</span>
                    <h2 className="text-4xl font-black text-white tracking-tight">{t('marketIntelligence')}</h2>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('aiConfidence')}</span>
                    <div className="text-3xl font-black text-emerald-400">{activeData?.confidence || 85}%</div>
                  </div>
                  <div className="w-16 h-16 rounded-full border-4 border-white/5 border-t-emerald-500 flex items-center justify-center relative">
                    <div className="text-xs font-black text-white">{activeData?.confidence || 85}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 relative z-10">
                <div className="md:col-span-4">
                  <div className={cn(
                    "w-full aspect-square rounded-[2.5rem] flex flex-col items-center justify-center border-2 shadow-2xl transition-all duration-500 hover:scale-105",
                    activeData?.verdict === 'BUY' ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-emerald-500/20" :
                    activeData?.verdict === 'WATCH' ? "bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-amber-500/20" :
                    "bg-rose-500/10 border-rose-500/30 text-rose-400 shadow-rose-500/20"
                  )}>
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] mb-4 opacity-70">{t('aiRecommendation')}</span>
                    <span className="text-6xl font-black tracking-tighter">{activeData?.verdict || 'BUY'}</span>
                  </div>
                </div>
                
                <div className="md:col-span-8 flex flex-col justify-center">
                  <div className="text-xl text-slate-300 leading-relaxed font-medium">
                    {activeData?.explanation}
                  </div>
                  
                  <div className="mt-8 flex items-center gap-6">
                    <button 
                      onClick={handleAudioInsight}
                      disabled={isLoadingAudio || isGeneratingInsight}
                      className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                      {isLoadingAudio ? <Loader2 className="w-4 h-4 animate-spin" /> : isPlaying ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      {isPlaying ? t('stopBriefing') : t('listenAiBriefing')}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Now Card */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
              <WhyNowCard reasoning={activeData?.whyNow || ""} loading={isGeneratingInsight} />
            </div>

            {/* Chart Pattern Intelligence */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-600">
              <PatternCard pattern={activeData?.pattern} loading={isGeneratingInsight} />
            </div>

            {/* AI Market Video Engine */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700">
              <MarketVideoEngine stockId={stockId} stockName={symbol} />
            </div>

            {/* Future Scenario Simulator */}
            <div className="glass-card p-12 rounded-[3.5rem] border-white/5 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-800">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex items-center justify-between mb-12 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <BrainCircuit className="w-7 h-7 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] block mb-1">{t('predictiveAnalytics')}</span>
                    <h3 className="text-3xl font-black text-white tracking-tight">{t('futureScenarios')}</h3>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 relative z-10">
                {isGeneratingInsight ? (
                  [1, 2, 3].map(i => (
                    <div key={i} className="glass p-8 rounded-3xl border-white/10 flex-1 min-w-[280px] h-[300px] animate-pulse" />
                  ))
                ) : (
                  (activeData?.scenarios || []).map((scenario: any, idx: number) => (
                    <ScenarioCard 
                      key={idx}
                      type={scenario.type}
                      probability={scenario.probability}
                      expectedMove={scenario.expectedMove}
                      explanation={scenario.explanation}
                      action={scenario.action}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Evidence & History */}
          <div className="lg:col-span-4 space-y-10">
            {/* Decision Evidence */}
            <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden animate-in fade-in slide-in-from-right-8 duration-700 delay-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <BarChart2 className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block mb-1">{t('dataPoints')}</span>
                  <h3 className="text-xl font-black text-white tracking-tight">{t('evidence')}</h3>
                </div>
              </div>

              <div className="space-y-6">
                {isGeneratingInsight ? (
                  [1, 2, 3, 4].map(i => (
                    <div key={i} className="h-16 bg-white/5 rounded-2xl animate-pulse" />
                  ))
                ) : (
                  (activeData?.evidence || []).map((item: any, idx: number) => (
                    <div key={idx} className="group/item flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center border", item.color)}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</div>
                        <div className="text-lg font-black text-white">{item.value}</div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-white/10 group-hover/item:bg-white/60 transition-all shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Historical Performance */}
            <div className="animate-in fade-in slide-in-from-right-8 duration-700 delay-600">
              <HistoricalPerformance symbol={symbol} loading={isGeneratingInsight} />
            </div>

            {/* Learning Section */}
            <div className="glass-card p-10 rounded-[3rem] border-l-4 border-indigo-500/50 bg-gradient-to-br from-indigo-500/5 to-transparent animate-float relative overflow-hidden group animate-in fade-in slide-in-from-right-8 duration-700 delay-700">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-colors duration-700" />
              <h3 className="text-xs font-black text-white mb-6 flex items-center gap-4 uppercase tracking-[0.3em]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                </div>
                {t('learnPattern')}
              </h3>
              <p className="text-base text-slate-400 leading-relaxed">
                <strong className="text-indigo-300 font-bold">{t('volumeAccumulation')}</strong> {t('volumeAccumulationDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <BuyModal 
        isOpen={isBuyModalOpen} 
        onClose={() => setIsBuyModalOpen(false)} 
        symbol={symbol} 
        currentPrice={price} 
      />

      <DeepAnalysisModal
        isOpen={isDeepAnalysisOpen}
        onClose={() => setIsDeepAnalysisOpen(false)}
        stockId={stockId}
      />
    </div>
  );
}
