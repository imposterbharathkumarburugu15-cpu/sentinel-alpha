import React from 'react';
import { Flame, ArrowRight, TrendingUp, Activity, Zap, Newspaper } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

export interface Opportunity {
  id: string;
  symbol: string;
  name: string;
  signalType: 'Breakout' | 'Volume Spike' | 'Insider Activity' | 'News Shift';
  confidence: number;
  explanation: string;
}

interface OpportunityRadarProps {
  opportunities: Opportunity[];
  onSelectStock: (id: string) => void;
}

const getSignalIcon = (type: Opportunity['signalType']) => {
  switch (type) {
    case 'Breakout': return <TrendingUp className="w-4 h-4 text-emerald-400" />;
    case 'Volume Spike': return <Activity className="w-4 h-4 text-blue-400" />;
    case 'Insider Activity': return <Zap className="w-4 h-4 text-purple-400" />;
    case 'News Shift': return <Newspaper className="w-4 h-4 text-amber-400" />;
  }
};

const getSignalColor = (type: Opportunity['signalType']) => {
  switch (type) {
    case 'Breakout': return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    case 'Volume Spike': return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
    case 'Insider Activity': return 'bg-purple-500/10 border-purple-500/20 text-purple-400';
    case 'News Shift': return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
  }
};

export function OpportunityRadar({ opportunities, onSelectStock }: OpportunityRadarProps) {
  const { t, language } = useLanguage();

  const translateType = (type: string) => {
    const key = `oppType${type.replace(/\s+/g, '')}`;
    return t(key as any) || type;
  };

  const translateExplanation = (explanation: string) => {
    // We will keep translateExplanation as is since it's matching full sentences, 
    // or we could add these to i18n.ts. Let's keep it for now as it's complex.
    if (language === 'HI') {
      if (explanation.includes('Unusual options activity')) return 'असामान्य विकल्प गतिविधि और संस्थागत खरीद का पता चला।';
      if (explanation.includes('Massive volume surge')) return 'प्रमुख प्रतिरोध स्तरों के माध्यम से भारी मात्रा में वृद्धि।';
      if (explanation.includes('CEO and CFO')) return 'सीईओ और सीएफओ ने हाल ही में महत्वपूर्ण शेयर खरीदे हैं।';
    }
    if (language === 'TE') {
      if (explanation.includes('Unusual options activity')) return 'అసాధారణ ఎంపికల కార్యాచరణ మరియు సంస్థాగత కొనుగోలు కనుగొనబడింది.';
      if (explanation.includes('Massive volume surge')) return 'కీలక ప్రతిఘటన స్థాయిల ద్వారా భారీ వాల్యూమ్ పెరుగుదల.';
      if (explanation.includes('CEO and CFO')) return 'CEO మరియు CFO ఇటీవల గణనీయమైన షేర్లను కొనుగోలు చేశారు.';
    }
    return explanation;
  };

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <Flame className="w-5 h-5 text-orange-400" />
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">{t('hiddenOpportunities')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {opportunities.map((opp) => (
          <div 
            key={opp.id}
            onClick={() => onSelectStock(opp.id)}
            className="group glass-card p-5 rounded-2xl border-white/5 hover:border-orange-500/30 transition-all duration-300 cursor-pointer relative overflow-hidden h-full flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black text-white tracking-tight">{opp.symbol}</h3>
                  <div className="text-xs text-slate-400 font-medium">{opp.name}</div>
                </div>
                <div className={cn("px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1.5", getSignalColor(opp.signalType))}>
                  {getSignalIcon(opp.signalType)}
                  {translateType(opp.signalType)}
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-4 line-clamp-2 min-h-[40px]">
                {translateExplanation(opp.explanation)}
              </p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('confidence')}</div>
                  <div className="text-sm font-black text-emerald-400">{opp.confidence}%</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-orange-500/20 group-hover:text-orange-400 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
