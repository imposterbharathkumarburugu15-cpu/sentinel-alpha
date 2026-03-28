import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Globe, Moon, Shield, CreditCard, Bell, 
  User, Lock, Smartphone, Mail, Clock, Download, ChevronRight, CheckCircle2, Zap
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { useUser, RiskLevel, InvestmentStyle, InvestmentGoal } from '../contexts/UserContext';
import { cn } from '../lib/utils';

type Tab = 'account' | 'preferences' | 'notifications' | 'billing';

interface SettingsProps {
  onNavigate?: (page: string) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const { t, language, setLanguage } = useLanguage();
  const { showToast } = useToast();
  const { profile, updateProfile } = useUser();
  const [activeTab, setActiveTab] = useState<Tab>('preferences');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    tradeAlerts: true,
    marketing: false
  });
  const [twoFactor, setTwoFactor] = useState(false);

  const tabs = [
    { id: 'account', icon: User, label: t('account') },
    { id: 'preferences', icon: SettingsIcon, label: t('preferences') },
    { id: 'notifications', icon: Bell, label: t('notifications') },
    { id: 'billing', icon: CreditCard, label: t('billing') },
  ];

  const renderAccountTab = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass p-6 rounded-2xl border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">{t('profileInfo')}</h3>
        <div className="flex items-center gap-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-2xl font-bold text-white">
            AM
          </div>
          <div className="flex-1">
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-400 mb-1">{t('firstName')}</label>
                <input type="text" defaultValue="Alex" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-400 mb-1">{t('lastName')}</label>
                <input type="text" defaultValue="Morgan" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">{t('emailAddress')}</label>
              <input type="email" defaultValue="alex.morgan@example.com" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button 
            onClick={() => showToast(t('profileUpdated'), 'success')}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            {t('saveChanges')}
          </button>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl border-white/10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          {t('security')}
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-slate-400" />
              <div>
                <div className="font-medium text-slate-200">{t('password')}</div>
                <div className="text-xs text-slate-400">{t('lastChanged')}</div>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-medium transition-colors border border-white/10">
              {t('change')}
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-slate-400" />
              <div>
                <div className="font-medium text-slate-200">{t('twoFactor')}</div>
                <div className="text-xs text-slate-400">{t('addExtraSecurity')}</div>
              </div>
            </div>
            <button 
              onClick={() => {
                setTwoFactor(!twoFactor);
                showToast(twoFactor ? t('twoFactorDisabled') : t('twoFactorEnabled'), 'success');
              }}
              className={cn("w-10 h-6 rounded-full relative transition-colors", twoFactor ? 'bg-indigo-500' : 'bg-slate-600')}
            >
              <span className={cn("absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all", twoFactor ? 'right-1' : 'left-1')}></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreferencesTab = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass p-6 rounded-2xl border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-indigo-400" />
          {t('investmentProfile')}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">{t('riskLevel')}</label>
            <select 
              value={profile.riskLevel}
              onChange={(e) => {
                updateProfile({ riskLevel: e.target.value as RiskLevel });
                showToast(t('riskLevelUpdated'), 'success');
              }}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">{t('investmentStyle')}</label>
            <select 
              value={profile.style}
              onChange={(e) => {
                updateProfile({ style: e.target.value as InvestmentStyle });
                showToast(t('investmentStyleUpdated'), 'success');
              }}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Short-term">Short-term</option>
              <option value="Long-term">Long-term</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">{t('primaryGoal')}</label>
            <select 
              value={profile.goal}
              onChange={(e) => {
                updateProfile({ goal: e.target.value as InvestmentGoal });
                showToast(t('primaryGoalUpdated'), 'success');
              }}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Growth">Growth</option>
              <option value="Safety">Safety</option>
            </select>
          </div>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-indigo-400" />
          {t('regionalSettings')}
        </h3>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-slate-200">{t('language')}</div>
            <div className="text-sm text-slate-400">{t('selectLanguage')}</div>
          </div>
          <select 
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value as any);
              showToast(e.target.value === 'HI' ? 'भाषा हिंदी में बदल दी गई' : e.target.value === 'TE' ? 'భాష తెలుగుకు మార్చబడింది' : 'Language changed to English', 'success');
            }}
            className="bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="EN">English (EN)</option>
            <option value="HI">Hindi (HI)</option>
            <option value="TE">Telugu (TE)</option>
          </select>
        </div>

        <div className="w-full h-px bg-white/5"></div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-slate-200">{t('timezone')}</div>
            <div className="text-sm text-slate-400">{t('setLocalTimezone')}</div>
          </div>
          <select className="bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500">
            <option value="UTC">UTC (GMT+0)</option>
            <option value="EST">Eastern Time (GMT-5)</option>
            <option value="IST">India Standard Time (GMT+5:30)</option>
          </select>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Moon className="w-5 h-5 text-indigo-400" />
          {t('appearance')}
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-slate-200">{t('theme')}</div>
            <div className="text-sm text-slate-400">{t('darkModeRec')}</div>
          </div>
          <div className="flex items-center gap-2 bg-black/20 rounded-lg p-1 border border-white/5">
            <button 
              onClick={() => {
                setTheme('dark');
                showToast(t('darkThemeApplied'), 'success');
              }}
              className={cn("px-3 py-1.5 rounded-md text-xs font-medium transition-colors", theme === 'dark' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200')}
            >
              {t('dark')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass p-6 rounded-2xl border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-indigo-400" />
          {t('notificationPrefs')}
        </h3>

        {[
          { id: 'email', icon: Mail, title: t('emailNotifs'), desc: t('receiveDaily') },
          { id: 'push', icon: Smartphone, title: t('pushNotifs'), desc: t('getInstantAlerts') },
          { id: 'tradeAlerts', icon: Zap, title: t('tradeAlerts'), desc: t('realTimeNotifs') },
          { id: 'marketing', icon: Globe, title: t('marketingNews'), desc: t('updatesAboutFeatures') },
        ].map((item, idx) => (
          <div key={item.id}>
            {idx > 0 && <div className="w-full h-px bg-white/5 my-4"></div>}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{item.title}</div>
                  <div className="text-xs text-slate-400">{item.desc}</div>
                </div>
              </div>
              <button 
                onClick={() => {
                  setNotifications(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof notifications] }));
                  showToast(t('prefsUpdated'), 'success');
                }}
                className={cn("w-10 h-6 rounded-full relative transition-colors", notifications[item.id as keyof typeof notifications] ? 'bg-indigo-500' : 'bg-slate-600')}
              >
                <span className={cn("absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all", notifications[item.id as keyof typeof notifications] ? 'right-1' : 'left-1')}></span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBillingTab = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Subscription */}
      <div className="glass p-6 rounded-2xl border-indigo-500/30 bg-gradient-to-br from-white/5 to-indigo-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4 relative z-10">
          <Shield className="w-5 h-5 text-indigo-400" />
          {t('subscription')}
        </h3>

        <div className="mb-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2 border border-indigo-500/30">
            {t('proPlan')}
          </div>
          <div className="text-3xl font-black text-white">$29<span className="text-lg text-slate-400 font-medium">/mo</span></div>
          <p className="text-sm text-slate-400 mt-2">{t('nextBilling')}</p>
        </div>

        <div className="space-y-3 mb-6 relative z-10">
          {[
            t('realTimeSignals'),
            t('advancedChartPatterns'),
            t('unlimitedWatchlist'),
            t('prioritySupport')
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {feature}
            </div>
          ))}
        </div>

        <div className="flex gap-3 relative z-10">
          <button 
            onClick={() => onNavigate?.('billing')}
            className="flex-1 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            {t('upgradePlan')}
          </button>
          <button 
            onClick={() => onNavigate?.('billing')}
            className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-colors border border-white/10"
          >
            {t('cancelSubscription')}
          </button>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl border-white/10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-indigo-400" />
          {t('paymentMethod')}
        </h3>
        <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
              <span className="text-xs font-bold text-white">VISA</span>
            </div>
            <div>
              <div className="font-medium text-slate-200">•••• •••• •••• 4242</div>
              <div className="text-xs text-slate-400">{t('expiresDate')}</div>
            </div>
          </div>
          <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            {t('edit')}
          </button>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl border-white/10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-400" />
          {t('billingHistory')}
        </h3>
        <div className="space-y-3">
          {[
            { date: 'Mar 1, 2026', amount: '$29.00', status: 'Paid' },
            { date: 'Feb 1, 2026', amount: '$29.00', status: 'Paid' },
            { date: 'Jan 1, 2026', amount: '$29.00', status: 'Paid' },
          ].map((invoice, i) => (
            <div key={i} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Download className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-200">{t('proPlanSubscription')}</div>
                  <div className="text-xs text-slate-400">{invoice.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-white">{invoice.amount}</div>
                <div className="text-xs text-emerald-400">{t('paid')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-indigo-400" />
          {t('settingsTitle')}
        </h1>
        <p className="text-slate-400">{t('manageAccount')}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 shrink-0 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                activeTab === tab.id 
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
              )}
            >
              <tab.icon className={cn("w-5 h-5", activeTab === tab.id ? "text-indigo-400" : "text-slate-500")} />
              {tab.label}
              {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {activeTab === 'account' && renderAccountTab()}
          {activeTab === 'preferences' && renderPreferencesTab()}
          {activeTab === 'notifications' && renderNotificationsTab()}
          {activeTab === 'billing' && renderBillingTab()}
        </div>
      </div>
    </div>
  );
}
