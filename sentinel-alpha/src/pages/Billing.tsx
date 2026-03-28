import React, { useState } from 'react';
import { Check, CreditCard, History, Zap, Shield, Crown, ArrowRight, Download, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { cn } from '../lib/utils';

export function Billing() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [currentPlanId, setCurrentPlanId] = useState<string>('starter');
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'starter',
      name: t('starter'),
      desc: t('starterDesc'),
      price: billingCycle === 'monthly' ? '$0' : '$0',
      icon: Zap,
      features: [
        t('realTimeSignals'),
        t('trackAssets'),
      ],
      current: currentPlanId === 'starter',
      color: 'slate'
    },
    {
      id: 'pro',
      name: t('pro'),
      desc: t('proDesc'),
      price: billingCycle === 'monthly' ? '$49' : '$39',
      icon: Shield,
      features: [
        t('realTimeSignals'),
        t('advancedAnalytics'),
        t('customAlerts'),
        t('prioritySupport'),
      ],
      popular: true,
      current: currentPlanId === 'pro',
      color: 'indigo'
    },
    {
      id: 'elite',
      name: t('elite'),
      desc: t('eliteDesc'),
      price: billingCycle === 'monthly' ? '$199' : '$159',
      icon: Crown,
      features: [
        t('realTimeSignals'),
        t('advancedAnalytics'),
        t('institutionalModels'),
        t('apiAccess'),
        t('prioritySupport'),
      ],
      current: currentPlanId === 'elite',
      color: 'emerald'
    }
  ];

  const billingHistory = [
    { id: 'INV-001', date: '2024-03-15', amount: '$0.00', status: 'paid' },
    { id: 'INV-002', date: '2024-02-15', amount: '$0.00', status: 'paid' },
    { id: 'INV-003', date: '2024-01-15', amount: '$0.00', status: 'paid' },
  ];

  const handleSelectPlan = async (planId: string, planName: string) => {
    setProcessingPlan(planId);
    showToast(`Processing payment for ${planName}...`, 'info');
    
    // Simulate API call and payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setCurrentPlanId(planId);
    setProcessingPlan(null);
    showToast(`Successfully upgraded to ${planName} plan!`, 'success');
  };

  const [isAddingPayment, setIsAddingPayment] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 'pm_1', type: 'VISA', last4: '4242', expiry: '12/26', isPrimary: true }
  ]);

  const handleAddPaymentMethod = async () => {
    setIsAddingPayment(true);
    showToast('Connecting to secure payment gateway...', 'info');
    
    // Simulate gateway connection
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newMethod = {
      id: `pm_${Date.now()}`,
      type: 'Mastercard',
      last4: Math.floor(1000 + Math.random() * 9000).toString(),
      expiry: '08/28',
      isPrimary: false
    };
    
    setPaymentMethods(prev => [...prev, newMethod]);
    setIsAddingPayment(false);
    showToast('Payment method added successfully!', 'success');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">{t('choosePlan')}</h1>
          <p className="text-slate-400 max-w-2xl">{t('billingDesc')}</p>
        </div>

        <div className="flex p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300",
              billingCycle === 'monthly' ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-slate-200"
            )}
          >
            {t('monthly')}
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2",
              billingCycle === 'yearly' ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-slate-200"
            )}
          >
            {t('yearly')}
            <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">
              {t('save20')}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div 
              key={plan.id}
              style={{ '--glow-color': plan.color === 'indigo' ? 'rgba(99, 102, 241, 0.3)' : plan.color === 'emerald' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(148, 163, 184, 0.3)' } as React.CSSProperties}
              className={cn(
                plan.popular ? "glass-card-glow" : "glass-card",
                "p-8 flex flex-col relative group overflow-hidden glass-hover",
                plan.popular && "border-indigo-500/30"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-bl-xl z-10">
                  {t('mostPopular')}
                </div>
              )}

              <div className="mb-8 relative z-10">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                  plan.color === 'indigo' ? "bg-indigo-500/20 text-indigo-400 shadow-indigo-500/20" :
                  plan.color === 'emerald' ? "bg-emerald-500/20 text-emerald-400 shadow-emerald-500/20" :
                  "bg-slate-500/20 text-slate-400 shadow-slate-500/20"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={cn(
                  "text-2xl font-bold mb-2",
                  plan.color === 'indigo' ? "text-gradient-indigo" :
                  plan.color === 'emerald' ? "text-gradient-emerald" :
                  "text-white"
                )}>{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-500 text-sm">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-8 relative z-10">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('features')}</div>
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-300 group/item">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-colors group-hover/item:border-emerald-500/50">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button
                onClick={() => !plan.current && handleSelectPlan(plan.id, plan.name)}
                disabled={plan.current || processingPlan !== null}
                className={cn(
                  "w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 relative z-10",
                  plan.current 
                    ? "bg-white/5 text-slate-400 border border-white/10 cursor-default" 
                    : processingPlan === plan.id
                    ? "bg-indigo-500/50 text-white cursor-wait"
                    : "bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 group-hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                {processingPlan === plan.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t('processing')}
                  </>
                ) : plan.current ? (
                  t('currentPlan')
                ) : (
                  <>
                    {t('selectPlan')}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{t('paymentMethod')}</h3>
              <p className="text-sm text-slate-400">{t('manageCards')}</p>
            </div>
            <CreditCard className="w-6 h-6 text-indigo-400" />
          </div>

          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group hover:border-indigo-500/30 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-slate-800 rounded border border-white/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white italic">{method.type}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">•••• •••• •••• {method.last4}</div>
                    <div className="text-xs text-slate-500">{t('expires')} {method.expiry}</div>
                  </div>
                </div>
                {method.isPrimary && (
                  <div className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-indigo-500/20">
                    {t('primary')}
                  </div>
                )}
              </div>
            ))}

            <button 
              onClick={handleAddPaymentMethod}
              disabled={isAddingPayment}
              className="w-full py-3 rounded-xl border border-dashed border-white/20 text-slate-400 text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAddingPayment ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t('connecting')}
                </>
              ) : (
                <>
                  + {t('addPaymentMethod')}
                </>
              )}
            </button>
          </div>
        </div>

        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{t('billingHistory')}</h3>
              <p className="text-sm text-slate-400">{t('viewInvoices')}</p>
            </div>
            <History className="w-6 h-6 text-indigo-400" />
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-4 px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <div>{t('invoice')}</div>
              <div>{t('date')}</div>
              <div>{t('amount')}</div>
              <div className="text-right">{t('status')}</div>
            </div>
            
            {billingHistory.map((item) => (
              <div key={item.id} className="grid grid-cols-4 px-4 py-4 rounded-xl bg-white/5 border border-transparent hover:border-white/10 transition-all group items-center">
                <div className="text-sm font-medium text-white flex items-center gap-2">
                  {item.id}
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download className="w-3 h-3 text-indigo-400" />
                  </button>
                </div>
                <div className="text-sm text-slate-400">{item.date}</div>
                <div className="text-sm text-slate-300 font-mono">{item.amount}</div>
                <div className="text-right">
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-500/20">
                    {t(item.status as any)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
