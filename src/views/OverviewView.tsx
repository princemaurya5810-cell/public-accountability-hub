import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquareText,
  Search,
} from 'lucide-react';
import type {
  AppView,
  CompiledMinistry,
  LangCode,
  NationalSnapshot,
  ProblemTagId,
} from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { getMinistryDisplayName, PROBLEM_TAGS } from '../i18n/ministries_hi';
import { fuzzySearchMinistries } from '../lib/fuzzySearch';
import { formatIndianNumber, formatScore } from '../lib/dataStore';
import { TrustActions } from '../components/TrustActions';
import { DirectActionHub } from '../components/DirectActionHub';

interface OverviewViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber: number | null | undefined;
  national: NationalSnapshot;
  ministries: CompiledMinistry[];
  onNavigate: (
    view: AppView,
    opts?: { slug?: string; problemTag?: ProblemTagId }
  ) => void;
  onOpenGuide: (seedPrompt?: string) => void;
  onNotify: (msg: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber,
  national,
  ministries,
  onNavigate,
  onOpenGuide,
  onNotify,
}) => {
  const [searchText, setSearchText] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const suggestions = useMemo(() => {
    if (!searchText.trim()) return [];
    return fuzzySearchMinistries(ministries, searchText, 7);
  }, [ministries, searchText]);

  const topGroupA = useMemo(
    () =>
      ministries
        .filter((m) => m.group === 'A')
        .sort((a, b) => a.graiRank - b.graiRank)
        .slice(0, 3),
    [ministries]
  );

  const topGroupB = useMemo(
    () =>
      ministries
        .filter((m) => m.group === 'B')
        .sort((a, b) => a.graiRank - b.graiRank)
        .slice(0, 3),
    [ministries]
  );

  const kpis = [
    {
      label: t.kpi.received,
      value: formatIndianNumber(national.received),
      sub: t.kpi.receivedSub,
    },
    {
      label: t.kpi.disposed,
      value: formatIndianNumber(national.disposed),
      sub: t.kpi.disposedSub,
      accent: 'text-[#34D399]',
    },
    {
      label: t.kpi.pending,
      value: formatIndianNumber(national.pending),
      sub: t.kpi.pendingSub,
      accent: 'text-[#F59E0B]',
    },
    {
      label: t.kpi.avgDays,
      value: `${national.avgRedressalDays} ${t.common.days}`,
      sub: t.kpi.avgDaysSub,
    },
    {
      label: t.kpi.newUsers,
      value: formatIndianNumber(national.newUsers),
      sub: t.kpi.newUsersSub,
    },
  ];

  const moduleCards: Array<{
    view: AppView;
    title: string;
    desc: string;
    meta: string;
  }> = [
    {
      view: 'leaderboard',
      title: t.overview.leaderboardCardTitle,
      desc: t.overview.leaderboardCardDesc,
      meta: lang === 'hi' ? '90 मंत्रालय · लाइव' : '90 Ministries · Live',
    },
    {
      view: 'compare',
      title: t.overview.compareCardTitle,
      desc: t.overview.compareCardDesc,
      meta: lang === 'hi' ? '4 आयाम · 11 संकेतक' : '4 Dimensions · 11 Indicators',
    },
    {
      view: 'trends',
      title: t.overview.trendsCardTitle,
      desc: t.overview.trendsCardDesc,
      meta: lang === 'hi' ? 'जन–जुलाई 2026 · अध्याय 5' : 'Jan–Jul 2026 · Chapter 5',
    },
    {
      view: 'map',
      title: t.overview.mapCardTitle,
      desc: t.overview.mapCardDesc,
      meta: lang === 'hi' ? '36 राज्य व UT · स्थानीय मैप' : '36 States & UTs · Local Map',
    },
    {
      view: 'rti',
      title: t.overview.rtiCardTitle,
      desc: t.overview.rtiCardDesc,
      meta: lang === 'hi' ? 'CIC RTI · MPLADS' : 'CIC RTI · MPLADS',
    },
    {
      view: 'methodology',
      title: t.overview.methodologyCardTitle,
      desc: t.overview.methodologyCardDesc,
      meta: lang === 'hi' ? '11 GRAI सूत्र · 21-दिन नियम' : '11 GRAI Formulas · 21-Day Rule',
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Editorial Hero Section */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs text-[#F59E0B] tracking-wide uppercase">
              {t.hero.kicker}
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#FAFAFA] tracking-tight leading-[1.15]">
              {t.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>
        </div>

        {/* Cadence Line + Trust Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
          <p className="text-xs font-mono text-[#A1A1AA]">
            {t.hero.cadencePrefix}{' '}
            <span className="text-[#FAFAFA] font-semibold">{periodLabel}</span>
          </p>
          <TrustActions
            lang={lang}
            t={t}
            periodLabel={periodLabel}
            reportNumber={reportNumber}
            onNotify={onNotify}
          />
        </div>

        {/* Instant Bilingual Fuzzy Search Bar with Mobile-Safe Suggestion Dropdown */}
        <div className="relative z-20">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (suggestions.length > 0) {
                setDropdownOpen(false);
                onNavigate('ministry', { slug: suggestions[0].ministry.slug });
              } else if (searchText.trim()) {
                setDropdownOpen(false);
                onOpenGuide(searchText.trim());
              }
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchText}
                onFocus={() => setDropdownOpen(true)}
                onBlur={() => {
                  window.setTimeout(() => setDropdownOpen(false), 160);
                }}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder={t.hero.searchPlaceholder}
                aria-label={t.hero.searchPlaceholder}
                className="w-full min-h-[48px] rounded-md bg-[#09090B] border border-[#27272A] pl-10 pr-4 text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => onOpenGuide(searchText.trim() || undefined)}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] rounded-md bg-[#F59E0B] text-[#09090B] text-sm font-semibold hover:bg-[#D97706] transition-colors shrink-0"
            >
              <MessageSquareText className="w-4 h-4" />
              <span>{t.hero.askAction}</span>
            </button>
          </form>

          {/* High z-index Mobile-Safe Suggestion Dropdown (onPointerDown prevents blur race) */}
          {dropdownOpen && searchText.trim().length > 0 && (
            <div
              role="listbox"
              className="absolute left-0 right-0 mt-1.5 z-50 rounded-md bg-[#141417] border border-[#3F3F46] shadow-2xl overflow-hidden max-h-80 overflow-y-auto"
            >
              {suggestions.length === 0 ? (
                <div className="p-4 text-xs text-[#A1A1AA] flex items-center justify-between gap-3">
                  <span>{t.hero.searchEmpty}</span>
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      setDropdownOpen(false);
                      onOpenGuide(searchText.trim());
                    }}
                    className="text-[#F59E0B] font-semibold shrink-0 hover:underline"
                  >
                    {t.hero.askAction} →
                  </button>
                </div>
              ) : (
                suggestions.map(({ ministry }) => (
                  <button
                    key={ministry.slug}
                    type="button"
                    role="option"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      setDropdownOpen(false);
                      setSearchText('');
                      onNavigate('ministry', { slug: ministry.slug });
                    }}
                    className="w-full text-left px-4 py-3 border-b border-[#27272A] last:border-b-0 hover:bg-[#09090B] flex items-center justify-between gap-3 min-h-[52px]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#FAFAFA] truncate">
                        {getMinistryDisplayName(ministry.slug, ministry.name, lang)}
                      </div>
                      <div className="text-[11px] font-mono text-[#A1A1AA] mt-0.5">
                        Group {ministry.group} · Rank #{ministry.graiRank} ·{' '}
                        {formatIndianNumber(ministry.raw.receipts)}{' '}
                        {lang === 'hi' ? 'प्राप्तियाँ' : 'receipts'}
                      </div>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#F59E0B] tabular-nums shrink-0">
                      {formatScore(ministry.graiScore)}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Everyday Citizen Problem Tags Strip */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-[#E4E4E7]">
              {t.hero.problemStripLabel}
            </span>
            <span className="text-[11px] text-[#71717A]">{t.hero.problemStripHint}</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {PROBLEM_TAGS.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => onNavigate('leaderboard', { problemTag: tag.id })}
                className="shrink-0 px-3 min-h-[40px] rounded-md bg-[#09090B] border border-[#27272A] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors"
              >
                {lang === 'hi' ? tag.hiLabel : tag.enLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible 30-Second Plain-Language Explainer */}
        <div className="border-t border-[#27272A] pt-4">
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            aria-expanded={guideOpen}
            className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-[#E4E4E7] hover:text-[#F59E0B] min-h-[40px]"
          >
            <span className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>{t.hero.guideToggle}</span>
            </span>
            {guideOpen ? (
              <ChevronUp className="w-4 h-4 text-[#A1A1AA] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#A1A1AA] shrink-0" />
            )}
          </button>

          {guideOpen && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                  {t.hero.guideQ1}
                </h3>
                <p className="text-xs text-[#D4D4D8] leading-relaxed">{t.hero.guideA1}</p>
              </div>
              <div className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                  {t.hero.guideQ2}
                </h3>
                <p className="text-xs text-[#D4D4D8] leading-relaxed">{t.hero.guideA2}</p>
              </div>
              <div className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                  {t.hero.guideQ3}
                </h3>
                <p className="text-xs text-[#D4D4D8] leading-relaxed">{t.hero.guideA3}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5 Verified National KPI Snapshot Cards */}
      <section aria-label={t.overview.snapshotTitle} className="space-y-3">
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAFAFA]">
          {t.overview.snapshotTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="rounded-lg bg-[#141417] border border-[#27272A] p-4 flex flex-col justify-between"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                {item.label}
              </span>
              <span
                className={`mt-2 font-mono text-2xl sm:text-[26px] font-bold tabular-nums ${
                  item.accent || 'text-[#FAFAFA]'
                }`}
              >
                {item.value}
              </span>
              <span className="mt-2 text-xs text-[#71717A] leading-snug">{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Explore Verified Modules Grid */}
      <section aria-label={t.overview.exploreTitle} className="space-y-3">
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAFAFA]">
          {t.overview.exploreTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {moduleCards.map((card) => (
            <button
              key={card.view}
              type="button"
              onClick={() => onNavigate(card.view)}
              className="group text-left rounded-lg bg-[#141417] border border-[#27272A] hover:border-[#F59E0B]/70 p-5 flex flex-col justify-between gap-4 transition-colors min-h-[144px]"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#FAFAFA] group-hover:text-[#F59E0B] transition-colors">
                    {card.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] shrink-0" />
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">{card.desc}</p>
              </div>
              <span className="font-mono text-[11px] text-[#71717A]">{card.meta}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Top Performers vs. High-Volume Spotlight */}
      <section aria-label={t.overview.spotlightTitle} className="space-y-3">
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAFAFA]">
          {t.overview.spotlightTitle}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Group A Top 3 */}
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#34D399]">
              {t.overview.topGroupA}
            </h3>
            <div className="divide-y divide-[#27272A]">
              {topGroupA.map((m) => (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => onNavigate('ministry', { slug: m.slug })}
                  className="w-full py-3 text-left flex items-center justify-between gap-3 hover:text-[#F59E0B] min-h-[52px]"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[#71717A] mr-2">#{m.graiRank}</span>
                    <span className="text-sm font-medium text-[#FAFAFA]">
                      {getMinistryDisplayName(m.slug, m.name, lang)}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#34D399] tabular-nums shrink-0">
                    {formatScore(m.graiScore)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Group B Top 3 */}
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
              {t.overview.topGroupB}
            </h3>
            <div className="divide-y divide-[#27272A]">
              {topGroupB.map((m) => (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => onNavigate('ministry', { slug: m.slug })}
                  className="w-full py-3 text-left flex items-center justify-between gap-3 hover:text-[#F59E0B] min-h-[52px]"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[#71717A] mr-2">#{m.graiRank}</span>
                    <span className="text-sm font-medium text-[#FAFAFA]">
                      {getMinistryDisplayName(m.slug, m.name, lang)}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#F59E0B] tabular-nums shrink-0">
                    {formatScore(m.graiScore)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Highest Volume Top 3 (33% share) */}
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#FAFAFA]">
              {t.overview.highVolumeTitle}
            </h3>
            <div className="divide-y divide-[#27272A]">
              {national.highestVolumeSpotlight.map((hv) => (
                <button
                  key={hv.slug}
                  type="button"
                  onClick={() => onNavigate('ministry', { slug: hv.slug })}
                  className="w-full py-3 text-left flex items-center justify-between gap-3 hover:text-[#F59E0B] min-h-[52px]"
                >
                  <span className="text-sm font-medium text-[#FAFAFA]">
                    {getMinistryDisplayName(hv.slug, hv.name, lang)}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F59E0B] tabular-nums shrink-0">
                    {formatIndianNumber(hv.portalGrievances)}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#A1A1AA] leading-relaxed pt-1">
              {t.overview.highVolumeNote}
            </p>
          </div>
        </div>
      </section>

      {/* Direct Official Citizen Action Hub */}
      <DirectActionHub lang={lang} t={t} />
    </div>
  );
};
