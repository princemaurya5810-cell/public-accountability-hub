import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { AppView, LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: LangCode;
  t: TranslationDictionary;
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, t, onNavigate }) => {
  return (
    <footer className="mt-16 border-t border-[#27272A] bg-[#0B0B0E] pb-[110px] pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={32} />
              <span className="font-serif text-base font-semibold text-[#FAFAFA]">
                Public Accountability Hub
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">{t.disclaimer}</p>
            <p className="text-xs font-mono text-[#71717A]">{t.sourceCitation}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#A1A1AA]">
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className="hover:text-[#F59E0B] min-h-[36px]"
            >
              {t.nav.leaderboard}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="hover:text-[#F59E0B] min-h-[36px]"
            >
              {t.nav.map}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rti')}
              className="hover:text-[#F59E0B] min-h-[36px]"
            >
              {t.nav.rti}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('methodology')}
              className="hover:text-[#F59E0B] min-h-[36px]"
            >
              {t.nav.methodology}
            </button>
            <a
              href="https://darpg.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F59E0B] min-h-[36px]"
            >
              <span>darpg.gov.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://pgportal.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F59E0B] min-h-[36px]"
            >
              <span>pgportal.gov.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#27272A]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#71717A]">
          <span>
            {lang === 'hi'
              ? 'शून्य काल्पनिक आँकड़े नीति (Zero Fabricated Data Policy) · सत्यापित सार्वजनिक डेटा'
              : 'Zero Fabricated Data Policy · Verified Public Official Records Only'}
          </span>
          <span>public-accountability-hub.netlify.app</span>
        </div>
      </div>
    </footer>
  );
};
