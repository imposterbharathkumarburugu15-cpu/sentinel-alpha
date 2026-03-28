import React from 'react';
import { Activity, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface PatternCardProps {
  pattern?: {
    name: string;
    confidence: number;
    explanation: string;
    successRate: string;
  };
  loading?: boolean;
}

export function PatternCard({ pattern, loading }: PatternCardProps) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <div className="glass-card p-8 rounded-[2.5rem] border-white/5 animate-pulse">
        <div className="h-6 w-48 bg-white/10 rounded mb-6"></div>
        <div className="flex gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/5"></div>
          <div className="flex-1 space-y-4">
            <div className="h-4 w-full bg-white/5 rounded"></div>
            <div className="h-4 w-3/4 bg-white/5 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!pattern) return null;

  return (
    <div className="glass-card p-8 rounded-[2.5rem] border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
          <Activity className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block mb-1">{t('chartPatternInt') || "Chart Pattern Intelligence"}</span>
          <h3 className="text-xl font-black text-white tracking-tight">{t('patternDetected') || "Pattern Detected"}</h3>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 relative z-10">
        <div className="flex-1 bg-black/20 p-6 rounded-3xl border border-white/5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-2xl font-black text-white tracking-tight mb-1">{pattern.name}</div>
              <div className="text-sm font-medium text-indigo-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {t('highProbSetup') || "High Probability Setup"}
              </div>
            </div>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm">
            {pattern.explanation}
          </p>
        </div>

        <div className="flex flex-row md:flex-col gap-4 min-w-[160px]">
          <div className="flex-1 bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20 flex flex-col justify-center">
            <div className="text-[10px] font-black text-emerald-400/70 uppercase tracking-widest mb-1">{t('confidence') || "Confidence"}</div>
            <div className="text-2xl font-black text-emerald-400">{pattern.confidence}%</div>
          </div>
          <div className="flex-1 bg-indigo-500/10 p-4 rounded-2xl border border-indigo-500/20 flex flex-col justify-center">
            <div className="text-[10px] font-black text-indigo-400/70 uppercase tracking-widest mb-1">{t('histSuccess') || "Hist. Success"}</div>
            <div className="text-2xl font-black text-indigo-400">{pattern.successRate}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
