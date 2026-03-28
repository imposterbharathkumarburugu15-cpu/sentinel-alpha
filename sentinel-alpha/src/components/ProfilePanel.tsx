import React from 'react';
import { User, Shield, Target, Clock } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

export function ProfilePanel() {
  const { profile } = useUser();
  const { t } = useLanguage();

  return (
    <div className="glass-card p-6 rounded-3xl border-white/5 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block mb-1">{t('personalizedBrain') || "Personalized Market Brain"}</span>
          <h3 className="text-sm font-bold text-white tracking-tight">{t('aiAdapted') || "AI Adapted to Your Profile"}</h3>
        </div>
      </div>

      <div className="flex-1 flex flex-wrap gap-3 relative z-10 w-full md:w-auto justify-start md:justify-end">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
          <Shield className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-medium text-slate-300">{t('risk') || "Risk"}: <span className="text-white font-bold">{profile.riskLevel}</span></span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
          <Clock className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-medium text-slate-300">{t('style') || "Style"}: <span className="text-white font-bold">{profile.style}</span></span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
          <Target className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-medium text-slate-300">{t('goal') || "Goal"}: <span className="text-white font-bold">{profile.goal}</span></span>
        </div>
      </div>
    </div>
  );
}
