import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView, LangCode, TopModuleId } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  view: AppView;
  lang: LangCode;
  t: TranslationDictionary;
  onNavigate: (view: AppView) => void;
  onToggleLang: (next: LangCode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  view,
  lang,
  t,
  onNavigate,
  onToggleLang,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeModule: TopModuleId =
    view === 'map' ? 'states' : view === 'rti' ? 'rti' : 'central';

  const centralNavItems: Array<{ id: AppView; label: string }> = [
    { id: 'overview', label: t.nav.overview },
    { id: 'leaderboard', label: t.nav.leaderboard },
    { id: 'compare', label: t.nav.compare },
    { id: 'trends', label: t.nav.trends },
    { id: 'methodology', label: t.nav.methodology },
  ];

  const handleNav = (nextView: AppView) => {
    setDrawerOpen(false);
    onNavigate(nextView);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#09090B] border-b border-[#27272A]">
      {/* Primary Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="flex items-center gap-2.5 text-left min-w-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-md"
        >
          <BrandLogo size={36} />
          <div className="min-w-0">
            <span className="block font-serif text-[15px] sm:text-[17px] font-semibold text-[#FAFAFA] tracking-tight truncate leading-tight">
              Public Accountability Hub
            </span>
            <span className="block text-[11px] font-mono text-[#A1A1AA] truncate">
              {lang === 'hi' ? 'CPGRAMS · रिपोर्ट 51 (जुलाई 2026)' : 'DARPG CPGRAMS · Report No. 51'}
            </span>
          </div>
        </button>

        {/* Desktop Central Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {centralNavItems.map((item) => {
            const isActive =
              view === item.id || (view === 'ministry' && item.id === 'leaderboard');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors min-h-[44px] ${
                  isActive
                    ? 'text-[#F59E0B] bg-[#141417]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#141417]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: EN / हिंदी Switch + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-md bg-[#141417] border border-[#27272A] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 sm:px-3 min-h-[36px] text-xs font-semibold rounded transition-colors ${
                lang === 'en'
                  ? 'bg-[#F59E0B] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-2.5 sm:px-3 min-h-[36px] text-xs font-semibold rounded transition-colors ${
                lang === 'hi'
                  ? 'bg-[#F59E0B] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#27272A] bg-[#141417] text-[#FAFAFA] hover:border-[#3F3F46]"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Top-Level Module Switcher Strip (Horizontally scrollable on small mobile viewports) */}
      <div className="border-t border-[#27272A]/80 bg-[#0E0E11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5">
          <button
            type="button"
            onClick={() =>
              handleNav(activeModule === 'central' && view !== 'overview' ? view : 'overview')
            }
            className={`shrink-0 inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-md text-xs sm:text-sm font-medium border transition-colors ${
              activeModule === 'central'
                ? 'bg-[#141417] border-[#F59E0B]/70 text-[#FAFAFA]'
                : 'bg-transparent border-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#141417]/60'
            }`}
          >
            <span>{t.modules.central}</span>
            <span className="font-mono text-[11px] text-[#34D399]">· {t.modules.liveTag}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('map')}
            className={`shrink-0 inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-md text-xs sm:text-sm font-medium border transition-colors ${
              activeModule === 'states'
                ? 'bg-[#141417] border-[#F59E0B]/70 text-[#FAFAFA]'
                : 'bg-transparent border-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#141417]/60'
            }`}
          >
            <span>{t.modules.states}</span>
            <span className="font-mono text-[11px] text-[#F59E0B]">· {t.modules.partialTag}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('rti')}
            className={`shrink-0 inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-md text-xs sm:text-sm font-medium border transition-colors ${
              activeModule === 'rti'
                ? 'bg-[#141417] border-[#F59E0B]/70 text-[#FAFAFA]'
                : 'bg-transparent border-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#141417]/60'
            }`}
          >
            <span>{t.modules.rti}</span>
            <span className="font-mono text-[11px] text-[#71717A]">· {t.modules.readyTag}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="lg:hidden border-t border-[#27272A] bg-[#141417] px-4 py-3 space-y-1">
          {centralNavItems.map((item) => {
            const isActive =
              view === item.id || (view === 'ministry' && item.id === 'leaderboard');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3.5 min-h-[44px] rounded-md text-sm font-medium flex items-center justify-between ${
                  isActive
                    ? 'bg-[#09090B] text-[#F59E0B] border border-[#27272A]'
                    : 'text-[#E4E4E7] hover:bg-[#09090B]/60'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 mt-2 border-t border-[#27272A] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNav('map')}
              className={`px-3 min-h-[44px] rounded-md text-xs font-medium border ${
                view === 'map'
                  ? 'border-[#F59E0B] text-[#F59E0B] bg-[#09090B]'
                  : 'border-[#27272A] text-[#E4E4E7] bg-[#09090B]/50'
              }`}
            >
              {t.nav.map}
            </button>
            <button
              type="button"
              onClick={() => handleNav('rti')}
              className={`px-3 min-h-[44px] rounded-md text-xs font-medium border ${
                view === 'rti'
                  ? 'border-[#F59E0B] text-[#F59E0B] bg-[#09090B]'
                  : 'border-[#27272A] text-[#E4E4E7] bg-[#09090B]/50'
              }`}
            >
              {t.nav.rti}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
