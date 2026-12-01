import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type {
  CompiledMinistry,
  LangCode,
  ManifestModuleInfo,
  MinistryGroupFilter,
  PerformancePreset,
  ProblemTagId,
} from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { getMinistryDisplayName, PROBLEM_TAGS } from '../i18n/ministries_hi';
import { fuzzySearchMinistries } from '../lib/fuzzySearch';
import { formatIndianNumber, formatPct, formatScore } from '../lib/dataStore';
import { exportMinistriesCsv } from '../lib/seo';
import { SmartFilterBar } from '../components/SmartFilterBar';
import { TrustActions } from '../components/TrustActions';

type SortKey = 'rank' | 'score' | 'receipts' | 'pending' | 'avgDays' | 'within21' | 'appeals';

interface LeaderboardViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  centralModule: ManifestModuleInfo;
  activePeriod: string;
  periodLabel: string;
  reportNumber: number | null | undefined;
  onPeriodChange: (p: string) => void;
  ministries: CompiledMinistry[];
  initialProblemTag?: ProblemTagId;
  onSelectMinistry: (slug: string) => void;
  onCompareMinistry: (slug: string) => void;
  onNotify: (msg: string) => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  lang,
  t,
  centralModule,
  activePeriod,
  periodLabel,
  reportNumber,
  onPeriodChange,
  ministries,
  initialProblemTag = 'all',
  onSelectMinistry,
  onCompareMinistry,
  onNotify,
}) => {
  const [group, setGroup] = useState<MinistryGroupFilter>('ALL');
  const [preset, setPreset] = useState<PerformancePreset>('default');
  const [problemTag, setProblemTag] = useState<ProblemTagId>(initialProblemTag);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const hasMomData = useMemo(
    () => ministries.some((m) => m.momScoreDelta !== null),
    [ministries]
  );

  const filteredRows = useMemo(() => {
    let rows = [...ministries];

    if (group !== 'ALL') {
      rows = rows.filter((m) => m.group === group);
    }

    if (problemTag !== 'all') {
      const tagCfg = PROBLEM_TAGS.find((p) => p.id === problemTag);
      if (tagCfg) {
        rows = rows.filter((m) => tagCfg.ministrySlugs.includes(m.slug));
      }
    }

    if (searchQuery.trim()) {
      rows = fuzzySearchMinistries(rows, searchQuery, 90).map((r) => r.ministry);
    }

    if (preset === 'top10') {
      return [...rows].sort((a, b) => b.graiScore - a.graiScore).slice(0, 10);
    }
    if (preset === 'bottom10') {
      return [...rows].sort((a, b) => a.graiScore - b.graiScore).slice(0, 10);
    }
    if (preset === 'highestVolume') {
      return [...rows].sort((a, b) => b.raw.receipts - a.raw.receipts);
    }
    if (preset === 'longestDisposal') {
      return [...rows].sort(
        (a, b) => b.indicators.avgDisposalDays - a.indicators.avgDisposalDays
      );
    }
    if (preset === 'over21Pending') {
      return [...rows]
        .filter((m) => m.annexure.over21Days !== null || m.indicators.avgDisposalDays > 21)
        .sort(
          (a, b) =>
            (b.annexure.over21Days ?? 0) - (a.annexure.over21Days ?? 0) ||
            b.indicators.avgDisposalDays - a.indicators.avgDisposalDays
        );
    }

    rows.sort((a, b) => {
      const mult = sortDir === 'asc' ? 1 : -1;
      switch (sortKey) {
        case 'rank':
          return (a.graiRank - b.graiRank) * mult;
        case 'score':
          return (a.graiScore - b.graiScore) * mult;
        case 'receipts':
          return (a.raw.receipts - b.raw.receipts) * mult;
        case 'pending':
          return ((a.annexure.cumPending ?? -1) - (b.annexure.cumPending ?? -1)) * mult;
        case 'avgDays':
          return (a.indicators.avgDisposalDays - b.indicators.avgDisposalDays) * mult;
        case 'within21':
          return ((a.indicators.atrWithin21dPct ?? -1) - (b.indicators.atrWithin21dPct ?? -1)) * mult;
        case 'appeals':
          return ((a.indicators.appealsFiledPct ?? -1) - (b.indicators.appealsFiledPct ?? -1)) * mult;
        default:
          return 0;
      }
    });

    return rows;
  }, [ministries, group, problemTag, searchQuery, preset, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    setPreset('default');
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'rank' || key === 'avgDays' ? 'asc' : 'desc');
    }
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return <ArrowUpDown className="w-3.5 h-3.5 text-[#71717A]" />;
    return sortDir === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#F59E0B]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#F59E0B]" />
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.leaderboard.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.leaderboard.subtitle}</p>
        </div>

        <TrustActions
          lang={lang}
          t={t}
          periodLabel={periodLabel}
          reportNumber={reportNumber}
          onNotify={onNotify}
          onDownloadCsv={() => {
            exportMinistriesCsv(filteredRows, periodLabel);
            onNotify(t.common.csvExported);
          }}
        />
      </div>

      <SmartFilterBar
        lang={lang}
        t={t}
        centralModule={centralModule}
        activePeriod={activePeriod}
        onPeriodChange={onPeriodChange}
        group={group}
        onGroupChange={setGroup}
        preset={preset}
        onPresetChange={setPreset}
        problemTag={problemTag}
        onProblemTagChange={setProblemTag}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        resultCount={filteredRows.length}
        totalCount={ministries.length}
        onResetAll={() => {
          setGroup('ALL');
          setPreset('default');
          setProblemTag('all');
          setSearchQuery('');
          setSortKey('score');
          setSortDir('desc');
        }}
      />

      {/* Responsive Table with Explicit Mobile Swipe Hint */}
      <div className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#27272A] flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
          <span>
            {periodLabel} · {filteredRows.length} {lang === 'hi' ? 'मंत्रालय' : 'ministries'}
          </span>
          <span className="md:hidden text-[#F59E0B]">{t.common.swipeTableHint}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('rank')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA]"
                  >
                    <span>{t.leaderboard.colRank}</span>
                    {renderSortIcon('rank')}
                  </button>
                </th>
                <th className="py-3 px-4">{t.leaderboard.colMinistry}</th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('score')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colScore}</span>
                    {renderSortIcon('score')}
                  </button>
                </th>
                {hasMomData && (
                  <th className="py-3 px-4 text-right">{t.leaderboard.colDelta}</th>
                )}
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('receipts')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colReceipts}</span>
                    {renderSortIcon('receipts')}
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('pending')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colPending}</span>
                    {renderSortIcon('pending')}
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('avgDays')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colAvgDays}</span>
                    {renderSortIcon('avgDays')}
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('within21')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colWithin21}</span>
                    {renderSortIcon('within21')}
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('appeals')}
                    className="inline-flex items-center gap-1 hover:text-[#FAFAFA] ml-auto"
                  >
                    <span>{t.leaderboard.colAppeals}</span>
                    {renderSortIcon('appeals')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/80 text-sm">
              {filteredRows.map((m) => {
                const scoreColor =
                  m.graiScore >= 0.7
                    ? 'text-[#34D399]'
                    : m.graiScore >= 0.5
                      ? 'text-[#F59E0B]'
                      : 'text-[#FB7185]';
                const over21 = m.indicators.avgDisposalDays > 21;

                return (
                  <tr
                    key={m.slug}
                    className="hover:bg-[#1C1C21] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-xs text-[#A1A1AA] whitespace-nowrap">
                      <span className="text-[#FAFAFA] font-semibold">#{m.graiRank}</span>
                      <span className="ml-1.5 text-[#71717A]">Grp {m.group}</span>
                    </td>
                    <td className="py-3.5 px-4 max-w-[340px]">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectMinistry(m.slug)}
                          className="text-left font-medium text-[#FAFAFA] hover:text-[#F59E0B] transition-colors leading-snug"
                        >
                          {getMinistryDisplayName(m.slug, m.name, lang)}
                        </button>
                        <button
                          type="button"
                          onClick={() => onCompareMinistry(m.slug)}
                          title={t.common.compareNow}
                          className="shrink-0 text-[11px] font-mono text-[#71717A] hover:text-[#F59E0B] px-1.5 py-0.5 rounded border border-transparent hover:border-[#27272A]"
                        >
                          vs
                        </button>
                      </div>
                    </td>
                    <td
                      className={`py-3.5 px-4 text-right font-mono font-semibold tabular-nums ${scoreColor}`}
                    >
                      {formatScore(m.graiScore)}
                    </td>
                    {hasMomData && (
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {m.momScoreDelta === null ? (
                          <span className="text-[#71717A]">—</span>
                        ) : (
                          <span
                            className={
                              m.momScoreDelta >= 0 ? 'text-[#34D399]' : 'text-[#FB7185]'
                            }
                          >
                            {m.momScoreDelta >= 0 ? '+' : ''}
                            {m.momScoreDelta.toFixed(3)}
                          </span>
                        )}
                      </td>
                    )}
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatIndianNumber(m.raw.receipts)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#A1A1AA]">
                      {m.annexure.cumPending !== null
                        ? formatIndianNumber(m.annexure.cumPending)
                        : t.leaderboard.under1000}
                    </td>
                    <td
                      className={`py-3.5 px-4 text-right font-mono tabular-nums ${
                        over21 ? 'text-[#FB7185] font-semibold' : 'text-[#E4E4E7]'
                      }`}
                    >
                      {m.indicators.avgDisposalDays} {t.common.days}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatPct(m.indicators.atrWithin21dPct)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#A1A1AA]">
                      {formatPct(m.indicators.appealsFiledPct)}
                    </td>
                  </tr>
                );
              })}

              {filteredRows.length === 0 && (
                <tr>
                  <td
                    colSpan={hasMomData ? 9 : 8}
                    className="py-10 px-4 text-center text-sm text-[#A1A1AA]"
                  >
                    {t.hero.searchEmpty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-[#27272A] text-xs text-[#71717A] leading-relaxed">
          {t.leaderboard.footnote}
        </div>
      </div>
    </div>
  );
};
