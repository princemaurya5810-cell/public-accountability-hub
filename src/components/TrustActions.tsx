import React from 'react';
import { Copy, Download, ExternalLink, Image as ImageIcon, Link2 } from 'lucide-react';
import type { LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { getOfficialSourceCitation } from '../lib/officialPortals';

interface TrustActionsProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber?: number | null;
  sourceUrl?: string;
  onNotify: (msg: string) => void;
  onDownloadCsv?: () => void;
  onDownloadPng?: () => void;
  showShareLink?: boolean;
}

export const TrustActions: React.FC<TrustActionsProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber = 51,
  sourceUrl = 'https://darpg.gov.in/',
  onNotify,
  onDownloadCsv,
  onDownloadPng,
  showShareLink = true,
}) => {
  const handleCopyCitation = async () => {
    const text = getOfficialSourceCitation(periodLabel, reportNumber, lang);
    try {
      await navigator.clipboard.writeText(text);
      onNotify(t.common.copiedCitation);
    } catch {
      onNotify(text);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify(t.common.copiedLink);
    } catch {
      onNotify(window.location.href);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#141417] border border-[#27272A] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>{t.common.verifySource}</span>
      </a>

      <button
        type="button"
        onClick={handleCopyCitation}
        className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#141417] border border-[#27272A] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors"
      >
        <Copy className="w-3.5 h-3.5" />
        <span>{t.common.copyCitation}</span>
      </button>

      {showShareLink && (
        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#141417] border border-[#27272A] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors"
        >
          <Link2 className="w-3.5 h-3.5" />
          <span>{t.common.copyShareLink}</span>
        </button>
      )}

      {onDownloadCsv && (
        <button
          type="button"
          onClick={onDownloadCsv}
          className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#141417] border border-[#27272A] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t.common.downloadCsv}</span>
        </button>
      )}

      {onDownloadPng && (
        <button
          type="button"
          onClick={onDownloadPng}
          className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#F59E0B] text-[#09090B] text-xs font-semibold hover:bg-[#D97706] transition-colors"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>{t.common.downloadPng}</span>
        </button>
      )}
    </div>
  );
};
