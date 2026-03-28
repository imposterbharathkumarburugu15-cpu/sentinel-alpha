import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { Loader2, ShoppingCart, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { BuyModal } from './BuyModal';

const CustomTooltip = ({ active, payload, label, language, t }: any) => {
  if (active && payload && payload.length) {
    const dataPoint = payload[0].payload;
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl min-w-[140px]">
        <p className="text-slate-400 text-xs mb-2 font-medium">{label}</p>
        <p className="text-white font-bold text-xl mb-2">
          ${payload[0].value.toFixed(2)}
        </p>
        <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
          <span className="text-slate-400">
            {t('volume')}:
          </span>
          <span className="text-slate-200 font-medium">{dataPoint.volume}M</span>
        </div>
      </div>
    );
  }
  return null;
};

export function ChartCard({ symbol, price: initialPrice, change: initialChange }: { symbol: string, price: number, change: number }) {
  const { language, t } = useLanguage();
  const { showToast } = useToast();
  const [timeframe, setTimeframe] = useState('1D');
  
  const [chartData, setChartData] = useState<any[]>([]);
  const [liveStats, setLiveStats] = useState({
    price: initialPrice,
    change: initialChange,
    volume: '54.2M',
    avgVolume: '48.1M',
    marketCap: '$2.98T'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const fetchChartData = async () => {
      try {
        // Placeholder API call simulation
        await new Promise(resolve => setTimeout(resolve, 800));

        if (isMounted) {
          const basePrice = initialPrice || 150;
          const points = timeframe === '1D' ? 14 : timeframe === '1W' ? 30 : timeframe === '1M' ? 30 : 50;
          const newData = [];
          
          let currentPrice = basePrice * 0.95; // Start a bit lower
          let startVol = 2.0;

          for (let i = 0; i < points; i++) {
            currentPrice = currentPrice + (Math.random() - 0.45) * (basePrice * 0.02);
            startVol = Math.max(0.5, startVol + (Math.random() - 0.5) * 2);
            
            let timeLabel = '';
            if (timeframe === '1D') {
              const hour = 9 + Math.floor(i / 2);
              const min = i % 2 === 0 ? '30' : '00';
              timeLabel = `${hour < 10 ? '0'+hour : hour}:${min}`;
            } else {
              timeLabel = `Day ${i+1}`;
            }

            newData.push({
              time: timeLabel,
              price: Number(currentPrice.toFixed(2)),
              volume: Number(startVol.toFixed(1))
            });
          }

          // Ensure the last point matches our live price roughly
          const finalPrice = newData[newData.length - 1].price;
          const finalChange = ((finalPrice - basePrice * 0.95) / (basePrice * 0.95) * 100);

          setChartData(newData);
          setLiveStats({
            price: finalPrice,
            change: Number(finalChange.toFixed(2)),
            volume: (Math.random() * 20 + 40).toFixed(1) + 'M',
            avgVolume: (Math.random() * 10 + 45).toFixed(1) + 'M',
            marketCap: '$' + (Math.random() * 0.5 + 2.5).toFixed(2) + 'T'
          });
          setIsLoading(false);
          setIsLive(true);
        }
      } catch (error) {
        console.error("Failed to fetch chart data", error);
        if (isMounted) setIsLoading(false);
      }
    };

    fetchChartData();

    // Real WebSocket connection for real-time live data updates
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;
    
    let ws: WebSocket | null = null;
    let reconnectTimeout: any;

    const connectWebSocket = () => {
      if (!isMounted) return;
      
      ws = new WebSocket(wsUrl);
      
      ws.onmessage = (event) => {
        if (!isMounted || timeframe !== '1D') return; // Only live update on 1D timeframe
        
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'PRICE_UPDATE' && data.symbols && data.symbols[symbol]) {
            const symbolData = data.symbols[symbol];
            
            setLiveStats(prev => {
              // Apply change percent to current price
              const priceChange = prev.price * symbolData.changePercent;
              const newPrice = Math.max(0.01, prev.price + priceChange);
              const newChange = ((newPrice - initialPrice) / initialPrice) * 100;
              
              // Parse current volume, add new volume, format back to string
              const currentVolNum = parseFloat(prev.volume.replace('M', ''));
              const newVolNum = currentVolNum + symbolData.addedVolume;
              
              return {
                ...prev,
                price: newPrice,
                change: newChange,
                volume: newVolNum.toFixed(1) + 'M'
              };
            });

            setChartData(prev => {
              if (prev.length === 0) return prev;
              const lastPrice = prev[prev.length - 1].price;
              const priceChange = lastPrice * symbolData.changePercent;
              const newPrice = Math.max(0.01, lastPrice + priceChange);
              const now = new Date();
              const timeLabel = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
              
              const newDataPoint = {
                time: timeLabel,
                price: Number(newPrice.toFixed(2)),
                volume: Number(symbolData.volume.toFixed(1))
              };
              
              // Keep the last 25 points for live view to simulate a moving window
              const updatedData = [...prev, newDataPoint];
              if (updatedData.length > 25) {
                updatedData.shift();
              }
              return updatedData;
            });
          }
        } catch (e) {
          console.error("Error parsing WebSocket message", e);
        }
      };

      ws.onclose = () => {
        if (isMounted) {
          reconnectTimeout = setTimeout(connectWebSocket, 3000);
        }
      };
      
      ws.onerror = (error) => {
        console.error("WebSocket error", error);
        ws?.close();
      };
    };

    connectWebSocket();

    return () => {
      isMounted = false;
      clearTimeout(reconnectTimeout);
      if (ws) {
        ws.close();
      }
    };
  }, [symbol, timeframe, initialPrice]);

  const isPositive = liveStats.change >= 0;
  const color = isPositive ? '#10b981' : '#f43f5e';

  return (
    <>
      <div className="glass p-6 rounded-2xl h-[500px] flex flex-col border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-white tracking-tight">{symbol}</h2>
              {isLive && timeframe === '1D' && (
                <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{t('live')}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-4 mt-2">
              {isLoading ? (
                <div className="h-8 w-32 bg-white/10 animate-pulse rounded-lg"></div>
              ) : (
                <>
                  <span className="text-2xl font-semibold text-slate-200">${liveStats.price.toFixed(2)}</span>
                  <span className={`px-2.5 py-1 rounded-lg text-sm font-medium ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {isPositive ? '+' : ''}{liveStats.change.toFixed(2)}%
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <div className="flex gap-2">
              {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                <button 
                  key={tf} 
                  onClick={() => {
                    setTimeframe(tf);
                    showToast(t('timeframeChanged').replace('{tf}', tf), 'success');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${timeframe === tf ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'}`}
                >
                  {tf}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsBuyModalOpen(true)}
              className="px-6 py-2 rounded-xl font-bold transition-colors shadow-lg flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20"
            >
              <ShoppingCart className="w-4 h-4" />
              {t('buy')} {symbol}
            </button>
          </div>
        </div>

        <div className="flex-1 w-full relative z-10">
          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                    <stop offset="95%" stopColor={color} stopOpacity={0}/>
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="time" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip content={<CustomTooltip language={language} t={t} />} cursor={{ stroke: '#ffffff20', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="price" stroke={color} strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" style={{ filter: 'url(#glow)' }} isAnimationActive={false} />
                <Brush 
                  dataKey="time" 
                  height={30} 
                  stroke={color} 
                  fill="#0f172a" 
                  tickFormatter={() => ''} 
                  className="opacity-70 hover:opacity-100 transition-opacity"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10 relative z-10">
          <div>
            <div className="text-xs text-slate-400 mb-1">{t('volume')}</div>
            <div className="text-sm font-semibold text-slate-200">
              {isLoading ? <div className="h-5 w-16 bg-white/10 animate-pulse rounded"></div> : liveStats.volume}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">{t('avgVol30d')}</div>
            <div className="text-sm font-semibold text-slate-200">
              {isLoading ? <div className="h-5 w-16 bg-white/10 animate-pulse rounded"></div> : liveStats.avgVolume}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">{t('marketCap')}</div>
            <div className="text-sm font-semibold text-slate-200">
              {isLoading ? <div className="h-5 w-16 bg-white/10 animate-pulse rounded"></div> : liveStats.marketCap}
            </div>
          </div>
        </div>
      </div>
      
      <BuyModal 
        isOpen={isBuyModalOpen} 
        onClose={() => setIsBuyModalOpen(false)} 
        symbol={symbol} 
        currentPrice={liveStats.price} 
      />
    </>
  );
}
