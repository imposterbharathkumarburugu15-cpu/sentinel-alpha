import React from 'react';
import { Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface WhyNowCardProps {
  reasoning: string;
  loading?: boolean;
}

export function WhyNowCard({ reasoning, loading }: WhyNowCardProps) {
  const { language, t } = useLanguage();

  if (loading) {
    return (
      <div className="glass p-4 rounded-xl border-white/10 border-l-4 border-l-indigo-500/50 animate-pulse">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-indigo-400" />
          <div className="h-4 w-24 bg-white/10 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full bg-white/5 rounded"></div>
          <div className="h-3 w-2/3 bg-white/5 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-4 rounded-xl border-white/10 border-l-4 border-l-indigo-500/50 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex items-center gap-2 mb-2 relative z-10">
        <Zap className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
        <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">{t('whyNow')}</span>
      </div>
      
      <p className="text-sm text-slate-300 leading-relaxed relative z-10">
        {reasoning || t('analyzingRealTime')}
      </p>
      
      {/* Decorative glow */}
      <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-12 bg-indigo-500/20 blur-xl rounded-full" />
    </motion.div>
  );
}
