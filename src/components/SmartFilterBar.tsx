import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import type {
  LangCode,
  ManifestModuleInfo,
  MinistryGroupFilter,
  PerformancePreset,
  ProblemTagId,
} from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { PROBLEM_TAGS } from '../i18n/ministries_hi';

interface SmartFilterBarProps {
  lang: LangCode;
  t: TranslationDictionary;
  centralModule: ManifestModuleInfo;
  activePeriod: string;
  onPeriodChange: (period: string) => void;
  group: MinistryGroupFilter;
  onGroupChange: (g: MinistryGroupFilter) => void;
  preset: PerformancePreset;
  onPresetChange: (p: PerformancePreset) => void;
  problemTag: ProblemTagId;
  onProblemTagChange: (tag: ProblemTagId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  resultCount: number;
  totalCount: number;
  onResetAll: () => void;
}

export const SmartFilterBar: React.FC<SmartFilterBarProps> = ({
  lang,
  t,
  centralModule,
  activePeriod,
  onPeriodChange,
  group,
  onGroupChange,
  preset,
  onPresetChange,
  problemTag,
  onProblemTagChange,
  searchQuery,
  onSearchChange,
  resultCount,
  totalCount,
  onResetAll,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasActiveFilter =
    group !== 'ALL' || preset !== 'default' || problemTag !== 'all' || searchQuery.trim() !== '';

  return (
    <section
      aria-label={t.filters.toggleLabel}
      className="rounded-lg bg-[#141417] border border-[#27272A]"
    >
      {/* Mobile Collapsible Header */}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex items-center gap-2 text-sm font-medium text-[#FAFAFA] min-h-[44px]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#F59E0B]" />
          <span>{t.filters.toggleLabel}</span>
          {mobileOpen ? (
            <ChevronUp className="w-4 h-4 text-[#A1A1AA]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#A1A1AA]" />
          )}
        </button>
        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
          {resultCount} / {totalCount}
        </span>
      </div>

      {/* Filter Controls Body */}
      <div className={`${mobileOpen ? 'block' : 'hidden'} md:block p-4 space-y-4 border-t border-[#27272A] md:border-t-0`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Period Selector dynamically read from manifest.json */}
          <div className="md:col-span-3">
            <label
              htmlFor="pah-period-select"
              className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5"
            >
              {t.filters.periodLabel}
            </label>
            <select
              id="pah-period-select"
              value={activePeriod}
              onChange={(e) => onPeriodChange(e.target.value)}
              className="w-full min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] px-3 text-sm text-[#FAFAFA] focus:border-[#F59E0B] focus:outline-none"
            >
              {centralModule.periods.map((p) => (
                <option key={p.period} value={p.period}>
                  {p.displayLabel}
                </option>
              ))}
              {centralModule.pendingArchivePeriods?.map((pending) => (
                <option key={pending.period} value={pending.period} disabled>
                  {pending.label} — {t.common.archiveSyncPending}
                </option>
              ))}
            </select>
          </div>

          {/* Group Segmented Control */}
          <div className="md:col-span-3">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              {t.filters.groupLabel}
            </span>
            <div className="grid grid-cols-3 rounded-md bg-[#09090B] border border-[#27272A] p-0.5">
              {(
                [
                  { id: 'ALL', label: lang === 'hi' ? 'सभी 90' : 'All 90' },
                  { id: 'A', label: 'Group A' },
                  { id: 'B', label: 'Group B' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onGroupChange(item.id)}
                  className={`min-h-[40px] rounded text-xs font-semibold transition-colors ${
                    group === item.id
                      ? 'bg-[#F59E0B] text-[#09090B]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Performance Preset */}
          <div className="md:col-span-3">
            <label
              htmlFor="pah-preset-select"
              className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5"
            >
              {t.filters.presetLabel}
            </label>
            <select
              id="pah-preset-select"
              value={preset}
              onChange={(e) => onPresetChange(e.target.value as PerformancePreset)}
              className="w-full min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] px-3 text-sm text-[#FAFAFA] focus:border-[#F59E0B] focus:outline-none"
            >
              <option value="default">{t.filters.presetDefault}</option>
              <option value="top10">{t.filters.presetTop10}</option>
              <option value="bottom10">{t.filters.presetBottom10}</option>
              <option value="highestVolume">{t.filters.presetHighestVolume}</option>
              <option value="longestDisposal">{t.filters.presetLongestDisposal}</option>
              <option value="over21Pending">{t.filters.presetOver21Pending}</option>
            </select>
          </div>

          {/* Fuzzy Search Input */}
          <div className="md:col-span-3">
            <label
              htmlFor="pah-filter-search"
              className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5"
            >
              {t.filters.searchLabel}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="pah-filter-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.filters.searchInputPlaceholder}
                className="w-full min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] pl-9 pr-3 text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Citizen Problem Tag Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#27272A]/80">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
            <button
              type="button"
              onClick={() => onProblemTagChange('all')}
              className={`shrink-0 px-3 min-h-[36px] rounded-md text-xs font-medium border transition-colors ${
                problemTag === 'all'
                  ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]'
                  : 'bg-[#09090B] border-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              {lang === 'hi' ? 'सभी समस्याएं' : 'All Issues'}
            </button>
            {PROBLEM_TAGS.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => onProblemTagChange(problemTag === tag.id ? 'all' : tag.id)}
                className={`shrink-0 px-3 min-h-[36px] rounded-md text-xs font-medium border transition-colors ${
                  problemTag === tag.id
                    ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]'
                    : 'bg-[#09090B] border-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {lang === 'hi' ? tag.hiLabel : tag.enLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
              {t.filters.showingCount} <strong className="text-[#FAFAFA]">{resultCount}</strong> / {totalCount}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-md border border-[#27272A] text-xs text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.common.clearFilters}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
