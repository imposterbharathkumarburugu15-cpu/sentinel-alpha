import React from 'react';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { History, TrendingUp, Minus, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface HistoricalPerformanceProps {
  symbol: string;
  loading?: boolean;
}

const mockPriceData = [
  { date: 'Jan', price: 150 },
  { date: 'Feb', price: 165 },
  { date: 'Mar', price: 160 },
  { date: 'Apr', price: 180 },
  { date: 'May', price: 175 },
  { date: 'Jun', price: 195 },
];

const mockSignals = [
  { date: 'May 15', type: 'BUY', price: 175, outcome: '+11.4%', success: true },
  { date: 'Mar 10', type: 'WATCH', price: 160, outcome: 'Neutral', success: true },
  { date: 'Jan 05', type: 'BUY', price: 150, outcome: '+10.0%', success: true },
];

export function HistoricalPerformance({ symbol, loading }: HistoricalPerformanceProps) {
  const { language, t } = useLanguage();
  
  if (loading) {
    return (
      <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden animate-pulse">
        <div className="h-8 w-48 bg-white/10 rounded mb-8"></div>
        <div className="h-64 w-full bg-white/5 rounded-2xl mb-8"></div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 w-full bg-white/5 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <History className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] block mb-1">{t('trackRecord')}</span>
            <h3 className="text-xl font-black text-white tracking-tight">{t('historicalPerformance')}</h3>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="h-64 w-full mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockPriceData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} domain={['dataMin - 10', 'dataMax + 10']} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
            />
            <Area type="monotone" dataKey="price" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Previous Signals */}
      <div>
        <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">{t('previousAiSignals')}</h4>
        <div className="space-y-3">
          {mockSignals.map((signal, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 glass rounded-2xl border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center border",
                  signal.type === 'BUY' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
                  "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                )}>
                  {signal.type === 'BUY' ? <TrendingUp className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{signal.type} {t('signal')}</div>
                  <div className="text-xs text-slate-400">{signal.date} • ${signal.price}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-right">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-0.5">{t('outcome')}</div>
                  <div className={cn(
                    "text-sm font-black",
                    signal.outcome.startsWith('+') ? "text-emerald-400" : "text-slate-300"
                  )}>
                    {signal.outcome}
                  </div>
                </div>
                {signal.success ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
