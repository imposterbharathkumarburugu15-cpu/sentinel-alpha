import React, { useMemo, useState, useEffect } from 'react';
import { Globe, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface SectorData {
  name: string;
  score: number; // -100 to 100
  trend: string;
  size: string;
  description: string;
}

const getHeatmapStyles = (score: number) => {
  if (score >= 60) return {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    text: 'text-emerald-400',
    glow: 'shadow-[inset_0_0_40px_rgba(16,185,129,0.3),0_0_20px_rgba(16,185,129,0.2)]',
    icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
  };
  if (score > 0) return {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400/80',
    glow: 'shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]',
    icon: <TrendingUp className="w-4 h-4 text-emerald-400/80" />
  };
  if (score <= -60) return {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    text: 'text-rose-400',
    glow: 'shadow-[inset_0_0_40px_rgba(244,63,94,0.3),0_0_20px_rgba(244,63,94,0.2)]',
    icon: <TrendingDown className="w-5 h-5 text-rose-400" />
  };
  if (score < 0) return {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    text: 'text-rose-400/80',
    glow: 'shadow-[inset_0_0_20px_rgba(244,63,94,0.1)]',
    icon: <TrendingDown className="w-4 h-4 text-rose-400/80" />
  };
  return {
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
    text: 'text-slate-400',
    glow: '',
    icon: <Minus className="w-4 h-4 text-slate-400" />
  };
};

export function MacroHeatmap() {
  const { t } = useLanguage();

  const initialSectors = useMemo(() => [
    { name: t('sectorTech'), score: 85, trend: '+5.2%', size: 'col-span-2 row-span-2', description: t('descTech') },
    { name: t('sectorFin'), score: 45, trend: '+1.1%', size: 'col-span-1 row-span-2', description: t('descFin') },
    { name: t('sectorHealth'), score: -20, trend: '-0.8%', size: 'col-span-1 row-span-1', description: t('descHealth') },
    { name: t('sectorEnergy'), score: -75, trend: '-3.4%', size: 'col-span-1 row-span-1', description: t('descEnergy') },
    { name: t('sectorCons'), score: 65, trend: '+2.8%', size: 'col-span-2 row-span-1', description: t('descCons') },
    { name: t('sectorInd'), score: 15, trend: '+0.4%', size: 'col-span-1 row-span-1', description: t('descInd') },
    { name: t('sectorUtil'), score: -10, trend: '-0.2%', size: 'col-span-1 row-span-1', description: t('descUtil') },
  ], [t]);

  const [sectors, setSectors] = useState(initialSectors);

  useEffect(() => {
    setSectors(initialSectors);
  }, [initialSectors]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSectors(prevSectors => prevSectors.map(sector => {
        // Randomly fluctuate score by -5 to +5
        const fluctuation = Math.floor(Math.random() * 11) - 5;
        let newScore = sector.score + fluctuation;
        // Clamp between -100 and 100
        newScore = Math.max(-100, Math.min(100, newScore));
        
        // Update trend string based on fluctuation
        const currentTrendVal = parseFloat(sector.trend.replace('%', ''));
        const newTrendVal = currentTrendVal + (fluctuation * 0.05);
        const newTrendStr = `${newTrendVal > 0 ? '+' : ''}${newTrendVal.toFixed(1)}%`;

        return {
          ...sector,
          score: newScore,
          trend: newTrendStr
        };
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-8 rounded-[2.5rem] border-white/5 relative overflow-hidden mb-8">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
            <Globe className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block mb-1">{t('macroSentiment')}</span>
            <h3 className="text-xl font-black text-white tracking-tight">{t('globalSectorHeatmap')}</h3>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.5)]" /> {t('bearish')}</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-500/50" /> {t('neutral')}</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.5)]" /> {t('bullish')}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-auto md:grid-rows-3 gap-4 relative z-10 h-auto md:h-[400px]">
        {sectors.map((sector) => {
          const styles = getHeatmapStyles(sector.score);
          return (
            <div 
              key={sector.name}
              className={cn(
                "group relative rounded-3xl border p-6 flex flex-col justify-between transition-all duration-500 hover:scale-[1.02] cursor-pointer overflow-hidden backdrop-blur-md",
                sector.size,
                styles.bg,
                styles.border,
                styles.glow
              )}
            >
              {/* Animated gradient overlay for 3D effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-black text-white tracking-tight mb-1">{sector.name}</h4>
                  <div className="text-xs font-medium text-slate-300/70 line-clamp-2 pr-4">{sector.description}</div>
                </div>
                <div className={cn("flex items-center justify-center w-10 h-10 rounded-full bg-black/20 backdrop-blur-md border border-white/5", styles.text)}>
                  {styles.icon}
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-end justify-between">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('aiScore')}</div>
                  <div className={cn("text-3xl font-black tracking-tighter", styles.text)}>
                    {sector.score > 0 ? '+' : ''}{sector.score}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('expectedMove')}</div>
                  <div className={cn("text-lg font-bold", styles.text)}>
                    {sector.trend}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
