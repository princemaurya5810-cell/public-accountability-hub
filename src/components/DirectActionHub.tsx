import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { DIRECT_ACTION_PORTALS } from '../lib/officialPortals';

interface DirectActionHubProps {
  lang: LangCode;
  t: TranslationDictionary;
  ministryPortal?: { name: string; url: string; domain: string } | null;
  filterCategories?: Array<'grievance' | 'rti' | 'reports' | 'funds'>;
}

export const DirectActionHub: React.FC<DirectActionHubProps> = ({
  lang,
  t,
  ministryPortal,
  filterCategories,
}) => {
  const portals = filterCategories
    ? DIRECT_ACTION_PORTALS.filter((p) => filterCategories.includes(p.category))
    : DIRECT_ACTION_PORTALS;

  return (
    <section
      aria-label={t.actionHub.title}
      className="rounded-lg bg-[#141417] border border-[#27272A] p-5 sm:p-6"
    >
      <div className="mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
          {t.actionHub.title}
        </h2>
        <p className="text-sm text-[#A1A1AA] mt-1">{t.actionHub.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ministryPortal && ministryPortal.url !== 'https://pgportal.gov.in/' && (
          <a
            href={ministryPortal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-4 rounded-md bg-[#09090B] border border-[#F59E0B]/50 hover:border-[#F59E0B] transition-colors min-h-[96px]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-semibold text-[#F59E0B] group-hover:underline">
                {t.actionHub.ministryPortalLabel}
              </span>
              <ExternalLink className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            </div>
            <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
              {ministryPortal.name} ({ministryPortal.domain})
            </p>
          </a>
        )}

        {portals.map((portal) => (
          <a
            key={portal.id}
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-4 rounded-md bg-[#09090B] border border-[#27272A] hover:border-[#F59E0B]/70 transition-colors min-h-[96px]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-semibold text-[#FAFAFA] group-hover:text-[#F59E0B] transition-colors">
                {lang === 'hi' ? portal.titleHi : portal.titleEn}
              </span>
              <ExternalLink className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] shrink-0 mt-0.5" />
            </div>
            <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
              {lang === 'hi' ? portal.noteHi : portal.noteEn}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};
