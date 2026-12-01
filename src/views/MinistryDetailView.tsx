import React from 'react';
import { AlertTriangle, ArrowLeft, GitCompare } from 'lucide-react';
import type { CompiledMinistry, LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { FRICTION_CATEGORIES_HI, getMinistryDisplayName } from '../i18n/ministries_hi';
import { bilingualTerm, GRAI_DIMENSIONS, GRAI_INDICATORS } from '../i18n/glossary';
import { formatIndianNumber, formatPct, formatScore } from '../lib/dataStore';
import { getMinistryOfficialPortal } from '../lib/officialPortals';
import { exportMinistryScorecardPng } from '../lib/pngExport';
import { TrustActions } from '../components/TrustActions';
import { DirectActionHub } from '../components/DirectActionHub';

interface MinistryDetailViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber: number | null | undefined;
  ministry: CompiledMinistry;
  onBack: () => void;
  onCompare: (slug: string) => void;
  onNotify: (msg: string) => void;
}

export const MinistryDetailView: React.FC<MinistryDetailViewProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber,
  ministry,
  onBack,
  onCompare,
  onNotify,
}) => {
  const displayName = getMinistryDisplayName(ministry.slug, ministry.name, lang);
  const officialPortal = getMinistryOfficialPortal(ministry.slug);

  const scoreTone =
    ministry.graiScore >= 0.7
      ? 'text-[#34D399]'
      : ministry.graiScore >= 0.5
        ? 'text-[#F59E0B]'
        : 'text-[#FB7185]';

  const handlePngDownload = async () => {
    await exportMinistryScorecardPng(ministry, periodLabel, lang);
    onNotify(t.common.pngDownloaded);
  };

  const formatIndicatorVal = (val: number | null, unit: '%' | 'days' | 'ratio') => {
    if (val === null || val === undefined) return t.common.dataNotPublished;
    if (unit === '%') return formatPct(val);
    if (unit === 'days') return `${val} ${t.common.days}`;
    return val.toFixed(2);
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] hover:text-[#F59E0B] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.detail.backToLeaderboard}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onCompare(ministry.slug)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-[#141417] border border-[#27272A] text-xs font-medium text-[#FAFAFA] hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>{t.common.compareNow}</span>
          </button>
          <TrustActions
            lang={lang}
            t={t}
            periodLabel={periodLabel}
            reportNumber={reportNumber}
            onNotify={onNotify}
            onDownloadPng={() => void handlePngDownload()}
          />
        </div>
      </div>

      {/* Ministry Hero Scorecard */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <p className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
            {ministry.shortCode} · Group {ministry.group} · {periodLabel}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA] leading-tight">
            {displayName}
          </h1>
          <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs font-mono text-[#A1A1AA]">
            <span>
              {t.leaderboard.colReceipts}:{' '}
              <strong className="text-[#FAFAFA]">
                {formatIndianNumber(ministry.raw.receipts)}
              </strong>
            </span>
            <span>
              {t.leaderboard.colAvgDays}:{' '}
              <strong
                className={
                  ministry.indicators.avgDisposalDays > 21 ? 'text-[#FB7185]' : 'text-[#FAFAFA]'
                }
              >
                {ministry.indicators.avgDisposalDays} {t.common.days}
              </strong>
            </span>
            <span>
              GROs Mapped:{' '}
              <strong className="text-[#FAFAFA]">
                {formatIndianNumber(ministry.raw.grosMapped)}
              </strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="rounded-md bg-[#09090B] border border-[#27272A] px-5 py-4">
            <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
              {t.detail.officialScore}
            </span>
            <span className={`block mt-1 font-mono text-3xl sm:text-4xl font-bold tabular-nums ${scoreTone}`}>
              {formatScore(ministry.graiScore)}
            </span>
            <span className="block text-[11px] font-mono text-[#71717A] mt-0.5">
              {t.detail.outOfOne}
            </span>
          </div>
          <div className="rounded-md bg-[#09090B] border border-[#27272A] px-5 py-4">
            <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
              {t.detail.officialRank}
            </span>
            <span className="block mt-1 font-mono text-3xl sm:text-4xl font-bold tabular-nums text-[#FAFAFA]">
              #{ministry.graiRank}
            </span>
            <span className="block text-[11px] font-mono text-[#71717A] mt-0.5">
              Group {ministry.group}
            </span>
          </div>
        </div>
      </section>

      {/* Official Methodological Caveat Alerts (only when applicable) */}
      {(ministry.notes.noOnlineFeedback ||
        ministry.notes.avgTimeOver21Days ||
        ministry.notes.noAppeals) && (
        <div className="rounded-lg bg-[#141417] border border-[#F59E0B]/40 p-4 space-y-2">
          {ministry.notes.avgTimeOver21Days && (
            <p className="text-xs text-[#FB7185] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.detail.caveatOver21}</span>
            </p>
          )}
          {ministry.notes.noOnlineFeedback && (
            <p className="text-xs text-[#F59E0B] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.detail.caveatNoFeedback}</span>
            </p>
          )}
          {ministry.notes.noAppeals && (
            <p className="text-xs text-[#A1A1AA] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.detail.caveatNoAppeals}</span>
            </p>
          )}
        </div>
      )}

      {/* Four Weighted GRAI Dimensions */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-4">
        <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
          {t.detail.dimensionsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GRAI_DIMENSIONS.map((dim) => {
            const score = ministry.dimensions[dim.key];
            const pct = Math.max(0, Math.min(100, score * 100));
            const barColor =
              score >= 0.7 ? 'bg-[#34D399]' : score >= 0.5 ? 'bg-[#F59E0B]' : 'bg-[#FB7185]';
            return (
              <div
                key={dim.key}
                className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#FAFAFA]">
                    {lang === 'hi' ? dim.hiShort : dim.enShort}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F59E0B] tabular-nums">
                    {score.toFixed(3)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#27272A] overflow-hidden">
                  <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* All 11 GRAI Indicators Table */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#27272A] flex items-center justify-between">
          <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
            {t.detail.indicatorsTitle}
          </h2>
          <span className="md:hidden text-[11px] font-mono text-[#F59E0B]">
            {t.common.swipeTableHint}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">{t.detail.colIndicator}</th>
                <th className="py-3 px-4 text-right">{t.detail.colWeight}</th>
                <th className="py-3 px-4 text-right">{t.detail.colActual}</th>
                <th className="py-3 px-4 text-right">{t.detail.colScore}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/80 text-sm">
              {GRAI_INDICATORS.map((ind) => {
                const measured = ministry.indicators[ind.indicatorKey];
                const subScore = ministry.scores[ind.scoreKey];
                return (
                  <tr key={ind.id} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 font-mono text-xs text-[#71717A]">{ind.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#FAFAFA]">
                        {bilingualTerm(ind.en, ind.hi, lang)}
                      </div>
                      <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
                        {lang === 'hi' ? ind.formulaHi : ind.formulaEn}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs text-[#A1A1AA]">
                      {ind.weight}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#FAFAFA]">
                      {formatIndicatorVal(measured, ind.unit)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#F59E0B]">
                      {subScore !== null && subScore !== undefined ? subScore.toFixed(3) : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Jan–Jul 2026 Cumulative & Governance Context */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-4">
        <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
          {t.detail.annexureTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              label: t.detail.cumReceipts,
              val:
                ministry.annexure.cumReceipts !== null
                  ? formatIndianNumber(ministry.annexure.cumReceipts)
                  : t.common.dataNotPublished,
            },
            {
              label: t.detail.cumDisposal,
              val:
                ministry.annexure.cumDisposal !== null
                  ? formatIndianNumber(ministry.annexure.cumDisposal)
                  : t.common.dataNotPublished,
            },
            {
              label: t.detail.cumPending,
              val:
                ministry.annexure.cumPending !== null
                  ? formatIndianNumber(ministry.annexure.cumPending)
                  : t.leaderboard.under1000,
            },
            {
              label: t.detail.pendingOver21,
              val:
                ministry.annexure.over21Days !== null
                  ? formatIndianNumber(ministry.annexure.over21Days)
                  : t.common.dataNotPublished,
            },
            {
              label: t.detail.appealPending,
              val:
                ministry.annexure.appealPending !== null
                  ? formatIndianNumber(ministry.annexure.appealPending)
                  : t.common.dataNotPublished,
            },
            {
              label: t.detail.reviewMeetings,
              val:
                ministry.annexure.julyReviewMeetings > 0
                  ? `${ministry.annexure.julyReviewMeetings} (${ministry.annexure.julyReviewChair || 'Secretary'})`
                  : '0',
            },
            {
              label: t.detail.categorisationLive,
              val: ministry.annexure.newCategorisationLiveDate || t.common.dataNotPublished,
            },
          ].map((box) => (
            <div
              key={box.label}
              className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-1"
            >
              <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
                {box.label}
              </span>
              <span className="block font-mono text-lg font-semibold text-[#FAFAFA] tabular-nums">
                {box.val}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recurring Chapter 5 Friction Categories for this Ministry (if present) */}
      {ministry.recurringCategories.length > 0 && (
        <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-4">
          <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
            {t.detail.recurringIssuesTitle}
          </h2>
          <div className="space-y-3">
            {ministry.recurringCategories.map((cat) => {
              const hi = FRICTION_CATEGORIES_HI[cat.rank];
              return (
                <div
                  key={cat.rank}
                  className="p-4 rounded-md bg-[#09090B] border border-[#27272A] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#FAFAFA]">
                      #{cat.rank} · {lang === 'hi' && hi ? hi.plainTitle : cat.plainTitle}
                    </h3>
                    <span className="font-mono text-xs text-[#F59E0B] tabular-nums">
                      {formatIndianNumber(cat.total)} (2022–2025)
                    </span>
                  </div>
                  <p className="text-xs text-[#D4D4D8] leading-relaxed">
                    {lang === 'hi' && hi ? hi.summary : cat.summary}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    <strong className="text-[#E4E4E7]">{t.trends.citizenFeedbackLabel}</strong>{' '}
                    {lang === 'hi' && hi ? hi.citizenFeedback : cat.citizenFeedback}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Direct Official Action Links including this Ministry's verified .gov.in portal */}
      <DirectActionHub
        lang={lang}
        t={t}
        ministryPortal={{
          name: displayName,
          url: officialPortal.url,
          domain: officialPortal.domain,
        }}
      />
    </div>
  );
};
