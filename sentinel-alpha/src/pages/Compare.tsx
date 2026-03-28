import React, { useState } from 'react';
import { Search, Plus, X, TrendingUp, TrendingDown, Activity, BarChart2, Zap, Minus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

// Mock data for comparison
const MOCK_STOCKS = [
  { id: 'AAPL', symbol: 'AAPL', name: 'Apple Inc.', price: 192.45, aiScore: 85, sentiment: 'Bullish', expectedMove: '+12%', marketCap: '$3.0T', volume: '52.4M' },
  { id: 'MSFT', symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.30, aiScore: 78, sentiment: 'Bullish', expectedMove: '+8%', marketCap: '$3.1T', volume: '24.1M' },
  { id: 'GOOGL', symbol: 'GOOGL', name: 'Alphabet Inc.', price: 148.20, aiScore: 83, sentiment: 'Bullish', expectedMove: '+10%', marketCap: '$1.8T', volume: '31.2M' },
  { id: 'TSLA', symbol: 'TSLA', name: 'Tesla, Inc.', price: 175.22, aiScore: 42, sentiment: 'Bearish', expectedMove: '-5%', marketCap: '$550B', volume: '105.8M' },
  { id: 'NVDA', symbol: 'NVDA', name: 'NVIDIA Corp.', price: 850.10, aiScore: 94, sentiment: 'Bullish', expectedMove: '+15%', marketCap: '$2.1T', volume: '45.6M' },
];

export function Compare() {
  const { t } = useLanguage();
  const [selectedStocks, setSelectedStocks] = useState<typeof MOCK_STOCKS>([MOCK_STOCKS[0], MOCK_STOCKS[1]]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const availableStocks = MOCK_STOCKS.filter(s => !selectedStocks.find(sel => sel.id === s.id));
  const searchResults = availableStocks.filter(s => 
    s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddStock = (stock: typeof MOCK_STOCKS[0]) => {
    if (selectedStocks.length < 4) {
      setSelectedStocks([...selectedStocks, stock]);
      setSearchQuery('');
      setIsSearching(false);
    }
  };

  const handleRemoveStock = (id: string) => {
    setSelectedStocks(selectedStocks.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">{t('compareStocks')}</h1>
          <p className="text-slate-400">{t('selectStocksToCompare')}</p>
        </div>
      </div>

      {/* Stock Selection Area */}
      <div className="glass-card p-6 rounded-3xl border-white/5 relative z-20">
        <div className="flex flex-wrap gap-4 items-center">
          {selectedStocks.map(stock => (
            <div key={stock.id} className="flex items-center gap-3 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-xl">
              <div className="font-bold text-white">{stock.symbol}</div>
              <button 
                onClick={() => handleRemoveStock(stock.id)}
                className="text-slate-400 hover:text-rose-400 transition-colors"
                title={t('remove')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          {selectedStocks.length < 4 && (
            <div className="relative">
              {isSearching ? (
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    autoFocus
                    placeholder={t('searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => setTimeout(() => setIsSearching(false), 200)}
                    className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50 w-64"
                  />
                  {searchQuery && searchResults.length > 0 && (
                    <div className="absolute top-full left-0 mt-2 w-full bg-[#0f172a] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
                      {searchResults.map(stock => (
                        <button
                          key={stock.id}
                          onClick={() => handleAddStock(stock)}
                          className="w-full text-left px-4 py-3 hover:bg-white/5 flex items-center justify-between transition-colors"
                        >
                          <div>
                            <div className="font-bold text-white">{stock.symbol}</div>
                            <div className="text-xs text-slate-400">{stock.name}</div>
                          </div>
                          <Plus className="w-4 h-4 text-indigo-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setIsSearching(true)}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 border-dashed px-4 py-2 rounded-xl text-slate-400 hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-sm font-medium">{t('addStock')}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Comparison Grid */}
      {selectedStocks.length > 0 && (
        <div className="glass-card rounded-[2.5rem] border-white/5 overflow-hidden relative z-10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-6 border-b border-white/5 bg-white/5 w-1/5">
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('comparison')}</div>
                  </th>
                  {selectedStocks.map(stock => (
                    <th key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5 w-1/5 bg-white/5">
                      <div className="text-2xl font-black text-white tracking-tight">{stock.symbol}</div>
                      <div className="text-sm text-slate-400 font-medium">{stock.name}</div>
                    </th>
                  ))}
                  {/* Fill empty columns if less than 4 stocks */}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <th key={`empty-th-${i}`} className="p-6 border-b border-white/5 border-l border-white/5 w-1/5 bg-white/5"></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Price Row */}
                <tr>
                  <td className="p-6 border-b border-white/5 font-medium text-slate-300 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-500/10 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-slate-400" />
                    </div>
                    {t('price')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5">
                      <div className="text-xl font-bold text-white">${stock.price.toFixed(2)}</div>
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-price-${i}`} className="p-6 border-b border-white/5 border-l border-white/5"></td>
                  ))}
                </tr>

                {/* AI Score Row */}
                <tr>
                  <td className="p-6 border-b border-white/5 font-medium text-slate-300 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-purple-400" />
                    </div>
                    {t('aiScore')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5">
                      <div className={cn(
                        "text-2xl font-black",
                        stock.aiScore >= 80 ? "text-emerald-400" : stock.aiScore >= 50 ? "text-amber-400" : "text-rose-400"
                      )}>
                        {stock.aiScore}/100
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-score-${i}`} className="p-6 border-b border-white/5 border-l border-white/5"></td>
                  ))}
                </tr>

                {/* Sentiment Row */}
                <tr>
                  <td className="p-6 border-b border-white/5 font-medium text-slate-300 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                      <BarChart2 className="w-4 h-4 text-indigo-400" />
                    </div>
                    {t('overallSentiment')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold",
                        stock.sentiment === 'Bullish' ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : 
                        stock.sentiment === 'Bearish' ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : 
                        "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                      )}>
                        {stock.sentiment === 'Bullish' ? <TrendingUp className="w-4 h-4" /> : 
                         stock.sentiment === 'Bearish' ? <TrendingDown className="w-4 h-4" /> : 
                         <Minus className="w-4 h-4" />}
                        {t(stock.sentiment.toLowerCase() as any) || stock.sentiment}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-sentiment-${i}`} className="p-6 border-b border-white/5 border-l border-white/5"></td>
                  ))}
                </tr>

                {/* Expected Move Row */}
                <tr>
                  <td className="p-6 border-b border-white/5 font-medium text-slate-300 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-blue-400" />
                    </div>
                    {t('expectedMove')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5">
                      <div className={cn(
                        "text-lg font-bold",
                        stock.expectedMove.startsWith('+') ? "text-emerald-400" : "text-rose-400"
                      )}>
                        {stock.expectedMove}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-move-${i}`} className="p-6 border-b border-white/5 border-l border-white/5"></td>
                  ))}
                </tr>

                {/* Market Cap Row */}
                <tr>
                  <td className="p-6 border-b border-white/5 font-medium text-slate-300 pl-16">
                    {t('marketCap')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-b border-white/5 border-l border-white/5 text-slate-300 font-medium">
                      {stock.marketCap}
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-mcap-${i}`} className="p-6 border-b border-white/5 border-l border-white/5"></td>
                  ))}
                </tr>

                {/* Volume Row */}
                <tr>
                  <td className="p-6 font-medium text-slate-300 pl-16">
                    {t('volume')}
                  </td>
                  {selectedStocks.map(stock => (
                    <td key={stock.id} className="p-6 border-l border-white/5 text-slate-300 font-medium">
                      {stock.volume}
                    </td>
                  ))}
                  {Array.from({ length: 4 - selectedStocks.length }).map((_, i) => (
                    <td key={`empty-vol-${i}`} className="p-6 border-l border-white/5"></td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
