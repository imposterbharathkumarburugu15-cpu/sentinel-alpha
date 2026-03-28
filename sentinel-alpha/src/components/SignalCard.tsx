import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Zap, Target, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

export interface SignalData {
  id: string;
  symbol: string;
  name: string;
  type: 'Breakout' | 'Momentum' | 'Reversal' | 'Accumulation';
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  confidence: number;
  insight: string;
  price: number;
  change: number;
}

interface SignalCardProps {
  key?: React.Key;
  signal: SignalData;
  onClick: (id: string) => void;
}

export function SignalCard({ signal, onClick }: SignalCardProps) {
  const { t, language } = useLanguage();
  const isBullish = signal.sentiment === 'Bullish';
  const isBearish = signal.sentiment === 'Bearish';

  const [liveData, setLiveData] = useState({
    price: signal.price,
    change: signal.change
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const fetchSignalData = async () => {
      try {
        // Placeholder API call simulation
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));
        
        if (isMounted) {
          // Simulate slight price movement
          const newPrice = signal.price + (Math.random() - 0.5) * (signal.price * 0.02);
          const changePercent = ((newPrice - signal.price) / signal.price) * 100;
          
          setLiveData({
            price: Number(newPrice.toFixed(2)),
            change: Number(changePercent.toFixed(2))
          });
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to fetch signal data", error);
        if (isMounted) setIsLoading(false);
      }
    };

    fetchSignalData();
    return () => { isMounted = false; };
  }, [signal.symbol, signal.price]);

  // Basic translation for signal types and sentiments
  const translateType = (type: string) => {
    const key = `signalType${type}`;
    return t(key as any) || type;
  };

  const translateSentiment = (sentiment: string) => {
    const key = `sentiment${sentiment}`;
    return t(key as any) || sentiment;
  };

  const translateInsight = (insight: string) => {
    // We will keep translateInsight as is since it's matching full sentences, 
    // or we could add these to i18n.ts. Let's keep it for now as it's complex.
    if (language === 'HI') {
      if (insight.includes('Strong volume accumulation')) return 'प्रतिरोध स्तर के पास मजबूत वॉल्यूम संचय। एआई मॉडल अगले 3 ट्रेडिंग सत्रों में $195 से ऊपर ब्रेकआउट की 75% संभावना की भविष्यवाणी करते हैं।';
      if (insight.includes('Momentum divergence')) return '4H चार्ट पर मोमेंटम डायवर्जेंस देखा गया। वर्तमान आपूर्ति क्षेत्र में संस्थागत बिक्री दबाव का पता चला।';
      if (insight.includes('Unprecedented options')) return 'अभूतपूर्व विकल्प प्रवाह गतिविधि। कॉल वॉल्यूम पुट वॉल्यूम से 4:1 से अधिक है। प्रवृत्ति शक्ति संकेतक अधिकतम पर।';
      if (insight.includes('Steady algorithmic')) return 'पिछले 5 दिनों में लगातार एल्गोरिदमिक खरीदारी का पता चला। कीमत 50-दिवसीय चलती औसत से ऊपर मजबूती से समेकित हो रही है।';
      if (insight.includes('Forming a classic')) return 'एक क्लासिक कप और हैंडल पैटर्न बनाना। वॉल्यूम प्रोफ़ाइल ऊपर की ओर कम प्रतिरोध का सुझाव देती है।';
      if (insight.includes('Approaching overbought')) return 'RSI पर ओवरबॉट क्षेत्र के करीब। एआई आंशिक लाभ लेने या स्टॉप लॉस को कड़ा करने का सुझाव देता है।';
    }
    if (language === 'TE') {
      if (insight.includes('Strong volume accumulation')) return 'రెసిస్టెన్స్ స్థాయి దగ్గర బలమైన వాల్యూమ్ సేకరణ. AI మోడల్స్ తదుపరి 3 ట్రేడింగ్ సెషన్లలో $195 పైన బ్రేక్అవుట్ అయ్యే అవకాశం 75% ఉందని అంచనా వేస్తున్నాయి.';
      if (insight.includes('Momentum divergence')) return '4H చార్ట్‌లో మొమెంటం డైవర్జెన్స్ గమనించబడింది. ప్రస్తుత సరఫరా జోన్‌లో సంస్థాగత అమ్మకాల ఒత్తిడి కనుగొనబడింది.';
      if (insight.includes('Unprecedented options')) return 'అపూర్వమైన ఆప్షన్స్ ఫ్లో యాక్టివిటీ. కాల్ వాల్యూమ్ పుట్ వాల్యూమ్‌ను 4:1 మించిపోయింది. ట్రెండ్ స్ట్రెంత్ ఇండికేటర్ గరిష్టంగా ఉంది.';
      if (insight.includes('Steady algorithmic')) return 'గత 5 రోజులుగా స్థిరమైన అల్గారిథమిక్ కొనుగోలు కనుగొనబడింది. ధర 50-రోజుల కదిలే సగటు పైన గట్టిగా ఏకీకృతం అవుతోంది.';
      if (insight.includes('Forming a classic')) return 'క్లాసిక్ కప్ మరియు హ్యాండిల్ ప్యాటర్న్‌ను ఏర్పరుస్తుంది. వాల్యూమ్ ప్రొఫైల్ పైకి తక్కువ ప్రతిఘటనను సూచిస్తుంది.';
      if (insight.includes('Approaching overbought')) return 'RSIలో ఓవర్‌బాట్ ప్రాంతానికి చేరుకుంటోంది. AI పాక్షిక లాభాలను తీసుకోవాలని లేదా స్టాప్ లాస్‌లను కఠినతరం చేయాలని సూచిస్తుంది.';
    }
    return insight;
  };

  return (
    <div 
      onClick={() => onClick(signal.id)}
      className="glass glass-hover p-5 rounded-2xl cursor-pointer flex flex-col gap-4 group relative overflow-hidden h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            {signal.symbol}
            <span className={cn(
              "text-xs px-2 py-0.5 rounded-full font-medium border",
              isBullish ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : 
              isBearish ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : 
              "bg-slate-500/10 text-slate-400 border-slate-500/20"
            )}>
              {translateSentiment(signal.sentiment)}
            </span>
          </h3>
          <p className="text-sm text-slate-400 mt-1">{signal.name}</p>
        </div>
        <div className="text-right">
          {isLoading ? (
            <div className="flex flex-col items-end gap-1">
              <div className="h-6 w-16 bg-white/10 animate-pulse rounded"></div>
              <div className="h-4 w-12 bg-white/10 animate-pulse rounded"></div>
            </div>
          ) : (
            <>
              <div className="text-lg font-semibold text-slate-200">${liveData.price.toFixed(2)}</div>
              <div className={cn(
                "text-sm font-medium flex items-center justify-end gap-1",
                liveData.change >= 0 ? "text-emerald-400" : "text-rose-400"
              )}>
                {liveData.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(liveData.change)}%
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-2 relative z-10">
        <div className="flex-1 bg-black/40 rounded-full h-1.5 overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-1000",
              isBullish ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : 
              isBearish ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" : 
              "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            )}
            style={{ width: `${signal.confidence}%` }}
          />
        </div>
        <span className="text-xs font-bold text-slate-300 w-10 text-right">{signal.confidence}%</span>
      </div>

      <div className="flex items-center gap-2 text-xs font-medium text-indigo-300 bg-indigo-500/10 px-3 py-2 rounded-lg border border-indigo-500/10 relative z-10">
        <Zap className="w-3.5 h-3.5" />
        {translateType(signal.type)} {t('aiSignal')}
      </div>

      <div className="mt-auto min-h-[40px] relative z-10 pt-2 border-t border-white/5">
        <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
          {translateInsight(signal.insight)}
        </p>
      </div>
    </div>
  );
}
