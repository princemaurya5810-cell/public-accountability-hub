import React, { useMemo } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CompiledMinistry, LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { getMinistryDisplayName } from '../i18n/ministries_hi';
import { bilingualTerm, GRAI_DIMENSIONS, GRAI_INDICATORS } from '../i18n/glossary';
import { formatIndianNumber, formatPct, formatScore } from '../lib/dataStore';
import { TrustActions } from '../components/TrustActions';

interface CompareViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber: number | null | undefined;
  ministries: CompiledMinistry[];
  firstSlug: string;
  secondSlug: string;
  onChangePair: (m1: string, m2: string) => void;
  onSelectMinistry: (slug: string) => void;
  onNotify: (msg: string) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber,
  ministries,
  firstSlug,
  secondSlug,
  onChangePair,
  onSelectMinistry,
  onNotify,
}) => {
  const sortedMinistries = useMemo(
    () => [...ministries].sort((a, b) => a.name.localeCompare(b.name)),
    [ministries]
  );

  const first =
    ministries.find((m) => m.slug === firstSlug) ||
    ministries.find((m) => m.slug === 'department-of-posts') ||
    ministries[0];
  const second =
    ministries.find((m) => m.slug === secondSlug) ||
    ministries.find((m) => m.slug === 'ministry-of-railways') ||
    ministries[1];

  const firstName = first ? getMinistryDisplayName(first.slug, first.name, lang) : '';
  const secondName = second ? getMinistryDisplayName(second.slug, second.name, lang) : '';

  const chartData = useMemo(() => {
    if (!first || !second) return [];
    return GRAI_DIMENSIONS.map((dim) => ({
      name: lang === 'hi' ? `${dim.hi} (${dim.weightPct}%)` : dim.enShort,
      A: Number(first.dimensions[dim.key].toFixed(3)),
      B: Number(second.dimensions[dim.key].toFixed(3)),
    }));
  }, [first, second, lang]);

  if (!first || !second) return null;

  const formatIndicatorVal = (val: number | null, unit: '%' | 'days' | 'ratio') => {
    if (val === null || val === undefined) return 'N/A';
    if (unit === '%') return formatPct(val);
    if (unit === 'days') return `${val} ${t.common.days}`;
    return val.toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.compare.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.compare.subtitle}</p>
        </div>
        <TrustActions
          lang={lang}
          t={t}
          periodLabel={periodLabel}
          reportNumber={reportNumber}
          onNotify={onNotify}
        />
      </div>

      {/* Dual Ministry Selector Bar */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="compare-m1"
            className="block text-[11px] font-mono uppercase tracking-wider text-[#F59E0B] mb-1.5"
          >
            {t.compare.firstLabel}
          </label>
          <select
            id="compare-m1"
            value={first.slug}
            onChange={(e) => onChangePair(e.target.value, second.slug)}
            className="w-full min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] px-3 text-sm text-[#FAFAFA] focus:border-[#F59E0B] focus:outline-none"
          >
            {sortedMinistries.map((m) => (
              <option key={m.slug} value={m.slug}>
                {getMinistryDisplayName(m.slug, m.name, lang)} (Grp {m.group} ·{' '}
                {formatScore(m.graiScore)})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={() => onChangePair(second.slug, first.slug)}
            aria-label={t.compare.swap}
            className="w-full md:w-11 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-md bg-[#09090B] border border-[#27272A] text-xs text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span className="md:hidden">{t.compare.swap}</span>
          </button>
        </div>

        <div className="md:col-span-5">
          <label
            htmlFor="compare-m2"
            className="block text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] mb-1.5"
          >
            {t.compare.secondLabel}
          </label>
          <select
            id="compare-m2"
            value={second.slug}
            onChange={(e) => onChangePair(first.slug, e.target.value)}
            className="w-full min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] px-3 text-sm text-[#FAFAFA] focus:border-[#38BDF8] focus:outline-none"
          >
            {sortedMinistries.map((m) => (
              <option key={m.slug} value={m.slug}>
                {getMinistryDisplayName(m.slug, m.name, lang)} (Grp {m.group} ·{' '}
                {formatScore(m.graiScore)})
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Head-to-Head Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { item: first, label: firstName, color: 'text-[#F59E0B]' },
          { item: second, label: secondName, color: 'text-[#38BDF8]' },
        ].map(({ item, label, color }) => (
          <div
            key={item.slug}
            className="rounded-lg bg-[#141417] border border-[#27272A] p-5 flex items-start justify-between gap-4"
          >
            <div className="min-w-0 space-y-2">
              <button
                type="button"
                onClick={() => onSelectMinistry(item.slug)}
                className="text-left font-serif text-lg font-semibold text-[#FAFAFA] hover:text-[#F59E0B] leading-snug"
              >
                {label}
              </button>
              <p className="text-xs font-mono text-[#A1A1AA]">
                Group {item.group} · Rank #{item.graiRank} ·{' '}
                {formatIndianNumber(item.raw.receipts)}{' '}
                {lang === 'hi' ? 'प्राप्तियाँ' : 'receipts'} · {item.indicators.avgDisposalDays}{' '}
                {t.common.days}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-[10px] font-mono uppercase text-[#71717A]">
                GRAI
              </span>
              <span className={`font-mono text-3xl font-bold tabular-nums ${color}`}>
                {formatScore(item.graiScore)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4 GRAI Dimensions Recharts Visual Comparison */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
        <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
          {t.compare.dimensionSection}
        </h2>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="name" tick={{ fill: '#A1A1AA', fontSize: 11 }} />
              <YAxis domain={[0, 1]} tick={{ fill: '#A1A1AA', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#09090B',
                  borderColor: '#3F3F46',
                  color: '#FAFAFA',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="A" name={first.shortCode} fill="#F59E0B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="B" name={second.shortCode} fill="#38BDF8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Complete Indicator-by-Indicator Comparison Table */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#27272A] flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
            {t.compare.indicatorSection}
          </h2>
          <span className="md:hidden text-[11px] font-mono text-[#F59E0B]">
            {t.common.swipeTableHint}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                <th className="py-3 px-4">{t.compare.metricCol}</th>
                <th className="py-3 px-4 text-right text-[#F59E0B]">{first.shortCode}</th>
                <th className="py-3 px-4 text-right text-[#38BDF8]">{second.shortCode}</th>
                <th className="py-3 px-4 text-right">{t.compare.deltaCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/80 text-sm">
              <tr>
                <td className="py-3 px-4 font-medium text-[#FAFAFA]">{t.compare.graiScore}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#F59E0B] font-semibold">
                  {formatScore(first.graiScore)}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#38BDF8] font-semibold">
                  {formatScore(second.graiScore)}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                  {(first.graiScore - second.graiScore >= 0 ? '+' : '') +
                    (first.graiScore - second.graiScore).toFixed(3)}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#FAFAFA]">{t.compare.julyReceipts}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                  {formatIndianNumber(first.raw.receipts)}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                  {formatIndianNumber(second.raw.receipts)}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#A1A1AA]">
                  {(first.raw.receipts - second.raw.receipts >= 0 ? '+' : '') +
                    formatIndianNumber(first.raw.receipts - second.raw.receipts)}
                </td>
              </tr>

              {GRAI_INDICATORS.map((ind) => {
                const vA = first.indicators[ind.indicatorKey];
                const vB = second.indicators[ind.indicatorKey];
                const delta =
                  vA !== null && vB !== null ? Number((vA - vB).toFixed(2)) : null;
                return (
                  <tr key={ind.id} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 text-[#E4E4E7]">
                      <span className="font-mono text-xs text-[#71717A] mr-2">#{ind.id}</span>
                      <span>{bilingualTerm(ind.en, ind.hi, lang)}</span>
                      <span className="ml-2 font-mono text-[11px] text-[#71717A]">
                        ({ind.weight})
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#FAFAFA]">
                      {formatIndicatorVal(vA, ind.unit)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#FAFAFA]">
                      {formatIndicatorVal(vB, ind.unit)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#A1A1AA]">
                      {delta === null
                        ? '—'
                        : `${delta >= 0 ? '+' : ''}${delta}${ind.unit === '%' ? ' pp' : ind.unit === 'days' ? ' d' : ''}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
