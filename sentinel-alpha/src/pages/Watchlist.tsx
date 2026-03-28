import React, { useState } from 'react';
import { Bookmark, TrendingUp, TrendingDown, MoreHorizontal, Plus, X, Trash2, ShoppingCart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { BuyModal } from '../components/BuyModal';

const INITIAL_WATCHLIST = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 192.45, change: 1.2, signal: 'Breakout', confidence: 87 },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 175.22, change: -2.4, signal: 'Reversal', confidence: 62 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 850.10, change: 4.5, signal: 'Momentum', confidence: 94 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.65, change: 0.5, signal: 'Neutral', confidence: 45 },
  { symbol: 'AMZN', name: 'Amazon.com', price: 178.30, change: 1.8, signal: 'Accumulation', confidence: 72 },
];

export function Watchlist() {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [watchlistData, setWatchlistData] = useState(INITIAL_WATCHLIST);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSymbol, setNewSymbol] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  const [buyModalSymbol, setBuyModalSymbol] = useState<string | null>(null);
  const [buyModalPrice, setBuyModalPrice] = useState<number>(0);

  const translateSignal = (signal: string) => {
    const key = `signalType${signal}`;
    return t(key as any) || signal;
  };

  const handleAddSymbol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    
    const symbol = newSymbol.toUpperCase().trim();
    if (watchlistData.some(item => item.symbol === symbol)) {
      showToast(t('symbolExists' as any), 'error');
      return;
    }

    const newItem = {
      symbol,
      name: `${symbol} Corp.`,
      price: +(Math.random() * 500 + 50).toFixed(2),
      change: +(Math.random() * 10 - 5).toFixed(2),
      signal: ['Breakout', 'Momentum', 'Reversal', 'Accumulation', 'Neutral'][Math.floor(Math.random() * 5)],
      confidence: Math.floor(Math.random() * 40 + 50)
    };

    setWatchlistData([newItem, ...watchlistData]);
    setNewSymbol('');
    setIsAddModalOpen(false);
    showToast(t('symbolAdded' as any), 'success');
  };

  const handleRemoveSymbol = (symbolToRemove: string) => {
    setWatchlistData(watchlistData.filter(item => item.symbol !== symbolToRemove));
    setActiveMenu(null);
    showToast(t('symbolRemoved' as any), 'success');
  };

  const handleBuyClick = (symbol: string, price: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenu(null);
    setBuyModalSymbol(symbol);
    setBuyModalPrice(price);
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-5xl mx-auto relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
            <Bookmark className="w-8 h-8 text-indigo-400" />
            {t('myWatchlist')}
          </h1>
          <p className="text-slate-400">{t('trackAssets')}</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/25 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {t('addSymbol')}
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden border-white/10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('asset')}</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">{t('price')}</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">{t('change24h')}</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('aiSignal')}</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">{t('confidence')}</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {watchlistData.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                  {t('watchlistEmpty' as any)}
                </td>
              </tr>
            ) : watchlistData.map((item) => {
              const isPositive = item.change >= 0;

              return (
                <tr key={item.symbol} className="hover:bg-white/5 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
                        {item.symbol[0]}
                      </div>
                      <div>
                        <div className="font-bold text-white">{item.symbol}</div>
                        <div className="text-xs text-slate-400">{item.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-slate-200">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={cn(
                      "inline-flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg",
                      isPositive ? "text-emerald-400 bg-emerald-500/10" : "text-rose-400 bg-rose-500/10"
                    )}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {Math.abs(item.change)}%
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border",
                      item.signal === 'Breakout' || item.signal === 'Momentum' || item.signal === 'Accumulation'
                        ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
                        : item.signal === 'Reversal'
                        ? "bg-rose-500/10 text-rose-300 border-rose-500/20"
                        : "bg-slate-500/10 text-slate-300 border-slate-500/20"
                    )}>
                      {translateSignal(item.signal)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-black/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-300 w-8">{item.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center relative">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => handleBuyClick(item.symbol, item.price, e)}
                        className="p-2 rounded-lg transition-colors flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500 opacity-0 group-hover:opacity-100"
                        title={t('buy')}
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(activeMenu === item.symbol ? null : item.symbol);
                        }}
                        className="p-2 text-slate-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {activeMenu === item.symbol && (
                      <>
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={(e) => { e.stopPropagation(); setActiveMenu(null); }}
                        />
                        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-32 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveSymbol(item.symbol);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-rose-400 hover:bg-white/5 flex items-center gap-2 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            {t('remove')}
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Symbol Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <h3 className="text-lg font-bold text-white">
                {t('addSymbol')}
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSymbol} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {t('symbolExample' as any)}
                </label>
                <input
                  type="text"
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  placeholder="AAPL"
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors uppercase"
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {t('cancel' as any)}
                </button>
                <button
                  type="submit"
                  disabled={!newSymbol.trim()}
                  className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/25"
                >
                  {t('add' as any)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {buyModalSymbol && (
        <BuyModal 
          isOpen={!!buyModalSymbol} 
          onClose={() => setBuyModalSymbol(null)} 
          symbol={buyModalSymbol} 
          currentPrice={buyModalPrice} 
        />
      )}
    </div>
  );
}
