import React from 'react';
import { Search, Bell, Globe, User, Menu, PanelLeftClose } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';

interface NavbarProps {
  onNavigate?: (page: string) => void;
  isSidebarOpen?: boolean;
  toggleSidebar?: () => void;
}

export function Navbar({ onNavigate, isSidebarOpen = true, toggleSidebar }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const { showToast } = useToast();

  return (
    <header className="h-20 glass border-b border-white/10 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-xl hover:bg-white/5"
          title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <div className="relative group flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            className="w-full bg-black/20 border border-white/10 rounded-full py-2.5 pl-11 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-black/20 rounded-full p-1 border border-white/5">
          {(['EN', 'HI', 'TE'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                language === lang 
                  ? 'bg-indigo-500 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <button 
          onClick={() => showToast(t('noNewNotifications'), 'info')}
          className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.8)]"></span>
        </button>

        <div className="w-px h-6 bg-white/10"></div>

        <button 
          onClick={() => onNavigate?.('settings')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="text-left hidden md:block">
            <div className="text-sm font-medium text-slate-200">Alex Morgan</div>
            <div className="text-xs text-slate-500">{t('proMember')}</div>
          </div>
        </button>
      </div>
    </header>
  );
}
