import React from 'react';
import { TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

export type ScenarioType = 'Bullish' | 'Neutral' | 'Bearish' | 'तेजी' | 'तटस्थ' | 'मंदी' | 'బుల్లిష్' | 'న్యూట్రల్' | 'బేరిష్';

interface ScenarioCardProps {
  type: ScenarioType;
  probability: number;
  expectedMove: string;
  explanation: string;
  action: string;
  loading?: boolean;
}

export function ScenarioCard({ type, probability, expectedMove, explanation, action, loading }: ScenarioCardProps) {
  const { language, t } = useLanguage();

  const isBullish = type === 'Bullish' || type === 'तेजी' || type === 'బుల్లిష్';
  const isNeutral = type === 'Neutral' || type === 'तटस्थ' || type === 'న్యూట్రల్';
  const isBearish = type === 'Bearish' || type === 'मंदी' || type === 'బేరిష్';

  let configKey = 'Neutral';
  if (isBullish) configKey = 'Bullish';
  if (isBearish) configKey = 'Bearish';

  const config = {
    Bullish: {
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      glow: 'shadow-emerald-500/20',
      accent: 'bg-emerald-500'
    },
    Neutral: {
      icon: Minus,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      glow: 'shadow-amber-500/20',
      accent: 'bg-amber-500'
    },
    Bearish: {
      icon: TrendingDown,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      glow: 'shadow-rose-500/20',
      accent: 'bg-rose-500'
    }
  }[configKey as keyof typeof config];

  if (loading) {
    return (
      <div className="glass p-5 rounded-2xl border-white/10 flex-1 flex flex-col h-full animate-pulse min-w-[280px]">
        <div className="flex justify-between items-start mb-4">
          <div className="h-6 w-20 bg-white/10 rounded"></div>
          <div className="h-6 w-12 bg-white/10 rounded"></div>
        </div>
        <div className="h-8 w-24 bg-white/10 rounded mb-4"></div>
        <div className="space-y-2 mb-4">
          <div className="h-3 w-full bg-white/5 rounded"></div>
          <div className="h-3 w-full bg-white/5 rounded"></div>
        </div>
        <div className="h-8 w-full bg-white/10 rounded"></div>
      </div>
    );
  }

  const Icon = config.icon;

  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn(
        "glass p-5 rounded-2xl border-white/10 flex-1 flex flex-col h-full min-w-[280px] transition-all duration-300 group relative overflow-hidden",
        `hover:${config.border} hover:shadow-2xl hover:${config.glow}`
      )}
    >
      {/* Background Accent Glow */}
      <div className={cn("absolute -top-12 -right-12 w-24 h-24 blur-3xl rounded-full opacity-20 transition-opacity group-hover:opacity-40", config.accent)} />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={cn("flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider", config.bg, config.color)}>
          <Icon className="w-3.5 h-3.5" />
          {type}
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{t('probability')}</div>
          <div className={cn("text-lg font-black", config.color)}>{probability}%</div>
        </div>
      </div>

      <div className="mb-4 relative z-10">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{t('expectedMove')}</div>
        <div className="text-2xl font-black text-white tracking-tight">{expectedMove}</div>
      </div>

      <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3 group-hover:line-clamp-none transition-all relative z-10">
        {explanation}
      </p>

      <div className={cn("mt-auto p-3 rounded-xl border border-white/5 flex items-center justify-between group-hover:border-white/20 transition-colors relative z-10", config.bg)}>
        <div className="text-xs font-medium text-slate-200">{action}</div>
        <ArrowRight className={cn("w-4 h-4 transition-transform group-hover:translate-x-1", config.color)} />
      </div>
    </motion.div>
  );
}
