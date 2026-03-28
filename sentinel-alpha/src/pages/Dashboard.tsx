import React, { useState, useEffect } from 'react';
import { SignalCard, SignalData } from '../components/SignalCard';
import { MacroHeatmap } from '../components/MacroHeatmap';
import { OpportunityRadar, Opportunity } from '../components/OpportunityRadar';
import { Activity, BarChart2, Zap, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const MOCK_SIGNALS: SignalData[] = [
  {
    id: 'AAPL',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    type: 'Breakout',
    sentiment: 'Bullish',
    confidence: 87,
    insight: 'Strong volume accumulation near resistance level. AI models predict a 75% probability of a breakout above $195 in the next 3 trading sessions.',
    price: 192.45,
    change: 1.2,
  },
  {
    id: 'TSLA',
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    type: 'Reversal',
    sentiment: 'Bearish',
    confidence: 62,
    insight: 'Momentum divergence observed on the 4H chart. Institutional selling pressure detected at the current supply zone.',
    price: 175.22,
    change: -2.4,
  },
  {
    id: 'NVDA',
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    type: 'Momentum',
    sentiment: 'Bullish',
    confidence: 94,
    insight: 'Unprecedented options flow activity. Call volume exceeds put volume by 4:1. Trend strength indicator at maximum.',
    price: 850.10,
    change: 4.5,
  },
  {
    id: 'MSFT',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    type: 'Accumulation',
    sentiment: 'Bullish',
    confidence: 78,
    insight: 'Steady algorithmic buying detected over the past 5 days. Price consolidating tightly above the 50-day moving average.',
    price: 415.30,
    change: 0.8,
  },
  {
    id: 'AMD',
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    type: 'Breakout',
    sentiment: 'Bullish',
    confidence: 81,
    insight: 'Forming a classic cup and handle pattern. Volume profile suggests low resistance to the upside.',
    price: 165.40,
    change: 2.1,
  },
  {
    id: 'META',
    symbol: 'META',
    name: 'Meta Platforms',
    type: 'Reversal',
    sentiment: 'Neutral',
    confidence: 55,
    insight: 'Approaching overbought territory on RSI. AI suggests taking partial profits or tightening stop losses.',
    price: 485.20,
    change: -0.5,
  },
  {
    id: 'AMZN',
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    type: 'Breakout',
    sentiment: 'Bullish',
    confidence: 89,
    insight: 'E-commerce and AWS segments showing strong growth indicators. Breaking above key resistance at $180.',
    price: 182.50,
    change: 1.8,
  },
  {
    id: 'GOOGL',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    type: 'Accumulation',
    sentiment: 'Bullish',
    confidence: 83,
    insight: 'AI announcements driving positive sentiment. Smart money accumulation detected in the $140-$145 range.',
    price: 148.20,
    change: 1.1,
  },
  {
    id: 'NFLX',
    symbol: 'NFLX',
    name: 'Netflix, Inc.',
    type: 'Momentum',
    sentiment: 'Bullish',
    confidence: 76,
    insight: 'Subscriber growth metrics exceeding expectations. Strong upward channel intact on the daily timeframe.',
    price: 615.80,
    change: 3.2,
  },
  {
    id: 'INTC',
    symbol: 'INTC',
    name: 'Intel Corporation',
    type: 'Reversal',
    sentiment: 'Bearish',
    confidence: 68,
    insight: 'Losing market share in key segments. Technical breakdown below the 200-day moving average.',
    price: 38.45,
    change: -1.5,
  },
  {
    id: 'CRWD',
    symbol: 'CRWD',
    name: 'CrowdStrike Holdings',
    type: 'Breakout',
    sentiment: 'Bullish',
    confidence: 91,
    insight: 'Cybersecurity sector tailwinds. Breaking out of a multi-week consolidation pattern with high relative volume.',
    price: 320.15,
    change: 5.4,
  },
  {
    id: 'PLTR',
    symbol: 'PLTR',
    name: 'Palantir Technologies',
    type: 'Momentum',
    sentiment: 'Bullish',
    confidence: 85,
    insight: 'Strong government and commercial contract wins. Retail and institutional sentiment highly aligned.',
    price: 24.80,
    change: 2.8,
  }
];

const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'NVDA',
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    signalType: 'Volume Spike',
    confidence: 94,
    explanation: 'Unprecedented options flow activity. Call volume exceeds put volume by 4:1.'
  },
  {
    id: 'CRWD',
    symbol: 'CRWD',
    name: 'CrowdStrike Holdings',
    signalType: 'Breakout',
    confidence: 91,
    explanation: 'Breaking out of a multi-week consolidation pattern with high relative volume.'
  },
  {
    id: 'PLTR',
    symbol: 'PLTR',
    name: 'Palantir Technologies',
    signalType: 'News Shift',
    confidence: 85,
    explanation: 'Strong government and commercial contract wins driving positive sentiment.'
  }
];

interface DashboardProps {
  onSelectStock: (id: string) => void;
}

export function Dashboard({ onSelectStock }: DashboardProps) {
  const { t, language } = useLanguage();
  const [signals, setSignals] = useState<SignalData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const fetchSignals = async () => {
      try {
        // Placeholder API call simulation
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (isMounted) {
          setSignals(MOCK_SIGNALS);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to fetch signals", error);
        if (isMounted) setIsLoading(false);
      }
    };

    fetchSignals();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">{t('marketPulse')}</h1>
          <p className="text-slate-400">{t('marketPulseDesc')}</p>
        </div>
        
        <div className="glass px-6 py-4 rounded-2xl flex items-center gap-6 border-indigo-500/20 shadow-lg shadow-indigo-500/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm text-slate-400">{t('overallSentiment')}</div>
              <div className="text-lg font-bold text-emerald-400">
                {t('bullish')} (68%)
              </div>
            </div>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-sm text-slate-400">{t('activeSignals')}</div>
              <div className="text-lg font-bold text-indigo-400">
                24 {t('detected')}
              </div>
            </div>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-sm text-slate-400">{t('aiAccuracy')}</div>
              <div className="text-lg font-bold text-purple-400">
                87.4%
              </div>
            </div>
          </div>
        </div>
      </div>

      <OpportunityRadar opportunities={MOCK_OPPORTUNITIES} onSelectStock={onSelectStock} />

      {isLoading ? (
        <div className="w-full h-64 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
        </div>
      ) : (
        <>
          <MacroHeatmap />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {signals.map(signal => (
              <SignalCard key={signal.id} signal={signal} onClick={onSelectStock} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
