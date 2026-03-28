import React from 'react';
import { Activity, LayoutDashboard, Settings, Bookmark, TrendingUp, CreditCard, HelpCircle, Globe, GitCompare } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
}

export function Sidebar({ activePage, setActivePage, isOpen = true }: SidebarProps) {
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'insight', label: t('insights'), icon: Activity },
    { id: 'watchlist', label: t('watchlist'), icon: Bookmark },
    { id: 'compare', label: t('compare'), icon: GitCompare },
    { id: 'sentinel360', label: t('sentinel360'), icon: Globe },
    { id: 'billing', label: t('billing'), icon: CreditCard },
    { id: 'settings', label: t('settings'), icon: Settings },
    { id: 'support', label: t('support'), icon: HelpCircle },
  ];

  return (
    <aside className={cn(
      "h-screen fixed left-0 top-0 glass border-r border-white/10 flex flex-col z-20 transition-all duration-300 ease-in-out",
      isOpen ? "w-64" : "w-20"
    )}>
      <div className={cn("flex items-center gap-3 transition-all duration-300", isOpen ? "p-6" : "p-6 justify-center")}>
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        {isOpen && <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">Sentinel Alpha</span>}
      </div>

      <nav className={cn("flex-1 py-6 space-y-2 overflow-y-auto custom-scrollbar", isOpen ? "px-4" : "px-3")}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id && item.id !== 'support';
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'support') {
                  // Dispatch a custom event or use a context to open the assistant
                  window.dispatchEvent(new CustomEvent('open-assistant'));
                } else {
                  setActivePage(item.id);
                }
              }}
              title={!isOpen ? item.label : undefined}
              className={cn(
                "w-full flex items-center py-3 rounded-xl transition-all duration-300 ease-out text-sm font-medium relative group overflow-hidden",
                isOpen ? "px-4 gap-3" : "justify-center px-0",
                isActive 
                  ? "bg-indigo-500/10 text-indigo-300 shadow-[inset_4px_0_0_0_rgba(99,102,241,1),0_0_15px_rgba(99,102,241,0.15)] border border-indigo-500/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
              )}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-r from-indigo-500/0 to-transparent transition-opacity duration-300 pointer-events-none", isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:from-white/5")}></div>
              <Icon className={cn("w-5 h-5 relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110", isActive ? "text-indigo-400" : "text-slate-500")} />
              {isOpen && <span className="relative z-10 whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {isOpen && (
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5">
          <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1">{t('proPlan')}</div>
          <div className="text-sm text-slate-300 mb-3">{t('unlockAdvanced')}</div>
          <button 
            onClick={() => setActivePage('billing')}
            className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/25"
          >
            {t('upgradeNow')}
          </button>
        </div>
      )}
    </aside>
  );
}
