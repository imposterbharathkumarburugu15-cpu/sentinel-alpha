import React, { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol: string;
  currentPrice: number;
}

export function BuyModal({ isOpen, onClose, symbol, currentPrice }: BuyModalProps) {
  const { language, t } = useLanguage();
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [shares, setShares] = useState<string>('1');
  const [orderType, setOrderType] = useState<'Market' | 'Limit'>('Market');

  const translate = (en: string, hi: string, te: string) => {
    if (language === 'HI') return hi;
    if (language === 'TE') return te;
    return en;
  };

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep('input');
      setShares('1');
      setOrderType('Market');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setStep('processing');
    // Simulate network request and order routing
    await new Promise(resolve => setTimeout(resolve, 2500));
    setStep('success');
  };

  const numShares = parseFloat(shares) || 0;
  const estimatedTotal = numShares * currentPrice;
  const buyingPower = 24500.00; // Mock buying power

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            {step === 'success' 
              ? t('orderComplete') 
              : t('buySymbol').replace('{symbol}', symbol)}
          </h3>
          {step !== 'processing' && (
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 'input' && (
            <div className="space-y-6">
              {/* Order Type */}
              <div className="flex p-1 bg-black/20 rounded-xl border border-white/5">
                <button
                  onClick={() => setOrderType('Market')}
                  className={cn("flex-1 py-2 rounded-lg text-sm font-medium transition-all", orderType === 'Market' ? "bg-indigo-500 text-white shadow-md" : "text-slate-400 hover:text-slate-200")}
                >
                  {t('market')}
                </button>
                <button
                  onClick={() => setOrderType('Limit')}
                  className={cn("flex-1 py-2 rounded-lg text-sm font-medium transition-all", orderType === 'Limit' ? "bg-indigo-500 text-white shadow-md" : "text-slate-400 hover:text-slate-200")}
                >
                  {t('limit')}
                </button>
              </div>

              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                    {t('shares')}
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={shares}
                    onChange={(e) => setShares(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-lg font-medium"
                  />
                </div>
                {orderType === 'Limit' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                      {t('limitPrice')}
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <input
                        type="number"
                        defaultValue={currentPrice.toFixed(2)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-lg font-medium"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">{t('currentPrice')}</span>
                  <span className="text-white font-medium">${currentPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">{t('estimatedTotal')}</span>
                  <span className="text-white font-bold">${estimatedTotal.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between text-xs">
                  <span className="text-slate-500">{t('buyingPower')}</span>
                  <span className={cn("font-medium", buyingPower >= estimatedTotal ? "text-emerald-400" : "text-rose-400")}>
                    ${buyingPower.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                disabled={numShares <= 0 || estimatedTotal > buyingPower}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                {t('reviewSubmitOrder')}
              </button>
            </div>
          )}

          {step === 'processing' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  {t('processingOrder')}
                </h4>
                <p className="text-sm text-slate-400">
                  {t('routingToExchange')}
                </p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="py-8 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">
                  {t('orderFilled')}
                </h4>
                <p className="text-slate-400">
                  {t('successfullyPurchased')} <strong className="text-white">{numShares}</strong> {t('sharesOf')} <strong className="text-white">{symbol}</strong> {t('at')} <strong className="text-white">${currentPrice.toFixed(2)}</strong>.
                </p>
              </div>
              <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center text-sm">
                <span className="text-slate-400">{t('totalCost')}</span>
                <span className="text-white font-bold">${estimatedTotal.toFixed(2)}</span>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-sm transition-all"
              >
                {t('done')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
