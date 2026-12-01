import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CategoriesData,
  CompiledMinistry,
  LangCode,
  NationalSnapshot,
  SeriesData,
} from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import {
  FRICTION_CATEGORIES_HI,
  getMinistryDisplayName,
  SUCCESS_STORIES_HI,
} from '../i18n/ministries_hi';
import { getStateDisplayName } from '../i18n/glossary';
import { formatIndianNumber, normalizeStateSlug } from '../lib/dataStore';
import { TrustActions } from '../components/TrustActions';

interface TrendsViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber: number | null | undefined;
  national: NationalSnapshot;
  series: SeriesData;
  categories: CategoriesData;
  ministries: CompiledMinistry[];
  onSelectMinistry: (slug: string) => void;
  onNotify: (msg: string) => void;
}

type AnnexureTab = 'over21' | 'highTime' | 'lowTime' | 'appealPend';

export const TrendsView: React.FC<TrendsViewProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber,
  national,
  series,
  categories,
  ministries,
  onSelectMinistry,
  onNotify,
}) => {
  const [annexTab, setAnnexTab] = useState<AnnexureTab>('over21');

  const ministryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const m of ministries) {
      map.set(m.slug, getMinistryDisplayName(m.slug, m.name, lang));
    }
    return map;
  }, [ministries, lang]);

  // Verified July 2026 Pending Age Split: 69% < 21 days vs 31% > 21 days of 83,866
  const pendingSplitData = useMemo(
    () => [
      {
        name: t.trends.under21Label,
        value: national.pendingUnder21DaysPct,
        cases: Math.round((national.pending * national.pendingUnder21DaysPct) / 100),
        color: '#34D399',
      },
      {
        name: t.trends.over21Label,
        value: 100 - national.pendingUnder21DaysPct,
        cases: national.pending - Math.round((national.pending * national.pendingUnder21DaysPct) / 100),
        color: '#FB7185',
      },
    ],
    [national, t]
  );

  // Verified July 2026 Top 3 High-Volume Ministries Share (33% combined vs 67% other 87)
  const top3ShareData = useMemo(() => {
    const colors = ['#F59E0B', '#38BDF8', '#A78BFA'];
    const top3Total = national.highestVolumeSpotlight.reduce(
      (sum, item) => sum + item.portalGrievances,
      0
    );
    const impliedOther = Math.round((top3Total * (100 - national.highestVolumeSharePct)) / national.highestVolumeSharePct);
    return [
      ...national.highestVolumeSpotlight.map((item, idx) => ({
        name: getMinistryDisplayName(item.slug, item.name, lang),
        value: item.portalGrievances,
        color: colors[idx % colors.length],
      })),
      {
        name: t.trends.otherMinistriesLabel,
        value: impliedOther,
        color: '#3F3F46',
      },
    ];
  }, [national, lang, t]);

  const top12States = useMemo(
    () =>
      series.stateNewUsersJuly2026.slice(0, 12).map((row) => {
        const slug = normalizeStateSlug(row.state);
        return {
          state: lang === 'hi' ? getStateDisplayName(slug, row.state, lang) : row.state,
          users: row.users,
        };
      }),
    [series, lang]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.trends.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.trends.subtitle}</p>
        </div>
        <TrustActions
          lang={lang}
          t={t}
          periodLabel={periodLabel}
          reportNumber={reportNumber}
          onNotify={onNotify}
        />
      </div>

      {/* Two Verified Donut Charts: Pending Age Split & Top 3 High-Volume Share */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
            {t.trends.pendingSplitTitle}
          </h2>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pendingSplitData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {pendingSplitData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${Number(value ?? 0)}%`, '']}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
            {t.trends.top3ShareTitle}
          </h2>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={top3ShareData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {top3ShareData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [formatIndianNumber(Number(value ?? 0)), '']}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Monthly Grievances & Monthly Appeals Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
              {t.trends.monthlyTitle}
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">{t.trends.monthlyDesc}</p>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={series.monthlyGrievances}
                margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="month" tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <YAxis tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <Tooltip
                  formatter={(v) => formatIndianNumber(Number(v ?? 0))}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar
                  dataKey="received"
                  name={lang === 'hi' ? 'प्राप्त (Received)' : 'Received'}
                  fill="#F59E0B"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="disposal"
                  name={lang === 'hi' ? 'निस्तारित (Disposed)' : 'Disposed'}
                  fill="#34D399"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="pendency"
                  name={lang === 'hi' ? 'लंबित (Pending)' : 'Pending'}
                  fill="#FB7185"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
              {t.trends.appealsTitle}
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">{t.trends.appealsDesc}</p>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={series.monthlyAppeals}
                margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="month" tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <YAxis tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <Tooltip
                  formatter={(v) => formatIndianNumber(Number(v ?? 0))}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line
                  type="monotone"
                  dataKey="receipts"
                  name={lang === 'hi' ? 'अपील प्राप्तियाँ' : 'Appeals Received'}
                  stroke="#F59E0B"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="disposal"
                  name={lang === 'hi' ? 'अपील निस्तारण' : 'Appeals Disposed'}
                  stroke="#34D399"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="pending"
                  name={lang === 'hi' ? 'अपील लंबित' : 'Appeals Pending'}
                  stroke="#FB7185"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* CSC Outreach & Top 12 States Registrations */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">{t.trends.cscTitle}</h2>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={series.monthlyCscGrievances}
                margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="month" tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <YAxis tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <Tooltip
                  formatter={(v) => formatIndianNumber(Number(v ?? 0))}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="count"
                  name={lang === 'hi' ? 'CSC शिकायतें' : 'CSC Grievances'}
                  fill="#38BDF8"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#FAFAFA]">
            {t.trends.stateUsersTitle}
          </h2>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={top12States}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis type="number" tick={{ fill: '#A1A1AA', fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="state"
                  width={120}
                  tick={{ fill: '#D4D4D8', fontSize: 10 }}
                />
                <Tooltip
                  formatter={(v) => formatIndianNumber(Number(v ?? 0))}
                  contentStyle={{
                    backgroundColor: '#09090B',
                    borderColor: '#3F3F46',
                    color: '#FAFAFA',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="users"
                  name={lang === 'hi' ? 'नए उपयोगकर्ता' : 'New Users'}
                  fill="#F59E0B"
                  radius={[0, 3, 3, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Chapter 5: Top 10 Recurring Citizen Friction Categories (2022–2025) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAFAFA]">
            {t.trends.frictionTitle}
          </h2>
          <p className="text-sm text-[#A1A1AA]">{t.trends.frictionSubtitle}</p>
        </div>

        <div className="rounded-lg bg-[#141417] border border-[#F59E0B]/40 p-4 text-xs text-[#D4D4D8] leading-relaxed">
          <strong className="text-[#F59E0B]">{t.trends.taxonomyCaveatTitle}: </strong>
          {categories.caveat2025}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.categories.map((cat) => {
            const hi = FRICTION_CATEGORIES_HI[cat.rank];
            return (
              <div
                key={cat.rank}
                className="rounded-lg bg-[#141417] border border-[#27272A] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-[#F59E0B]">
                      #{cat.rank} · {cat.ministryCode}
                    </span>
                    <span className="font-mono text-xs text-[#E4E4E7] tabular-nums shrink-0">
                      {formatIndianNumber(cat.total)} (2022–2025)
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#FAFAFA] leading-snug">
                    {lang === 'hi' && hi ? hi.plainTitle : cat.plainTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onSelectMinistry(cat.ministrySlug)}
                    className="text-xs font-medium text-[#F59E0B] hover:underline text-left"
                  >
                    {ministryNameMap.get(cat.ministrySlug) || cat.ministryName} →
                  </button>
                  <p className="text-xs text-[#D4D4D8] leading-relaxed">
                    {lang === 'hi' && hi ? hi.summary : cat.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#27272A] space-y-2">
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    <strong className="text-[#E4E4E7]">{t.trends.citizenFeedbackLabel}</strong>{' '}
                    {lang === 'hi' && hi ? hi.citizenFeedback : cat.citizenFeedback}
                  </p>
                  <div className="grid grid-cols-4 gap-2 pt-1 text-[11px] font-mono text-[#A1A1AA]">
                    {['2022', '2023', '2024', '2025'].map((yr) => (
                      <div key={yr} className="bg-[#09090B] rounded px-2 py-1 text-center">
                        <span className="block text-[10px] text-[#71717A]">{yr}</span>
                        <span className="text-[#FAFAFA] tabular-nums">
                          {formatIndianNumber(cat.yearly[yr] ?? 0)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Jan–Jul 2026 Cumulative Annexures Tabs */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#27272A] space-y-3">
          <h2 className="font-serif text-xl font-semibold text-[#FAFAFA]">
            {t.trends.annexuresTitle}
          </h2>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { id: 'over21', label: t.trends.tabOver21 },
                { id: 'highTime', label: t.trends.tabHighTime },
                { id: 'lowTime', label: t.trends.tabLowTime },
                { id: 'appealPend', label: t.trends.tabAppealPend },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAnnexTab(tab.id)}
                className={`shrink-0 px-3.5 min-h-[40px] rounded-md text-xs font-medium border transition-colors ${
                  annexTab === tab.id
                    ? 'bg-[#F59E0B] text-[#09090B] border-[#F59E0B] font-semibold'
                    : 'bg-[#09090B] text-[#A1A1AA] border-[#27272A] hover:text-[#FAFAFA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase text-[#A1A1AA]">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">{t.leaderboard.colMinistry}</th>
                <th className="py-3 px-4 text-right">
                  {annexTab === 'over21'
                    ? t.detail.cumPending
                    : annexTab === 'appealPend'
                      ? t.detail.cumReceipts
                      : t.detail.cumDisposal}
                </th>
                <th className="py-3 px-4 text-right">
                  {annexTab === 'over21'
                    ? t.detail.pendingOver21
                    : annexTab === 'appealPend'
                      ? t.detail.appealPending
                      : t.leaderboard.colAvgDays}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/80 text-sm">
              {annexTab === 'over21' &&
                series.annexures.pendingOver21Days.map((row) => (
                  <tr key={row.slug} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 font-mono text-xs text-[#71717A]">#{row.rank}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectMinistry(row.slug)}
                        className="text-left font-medium text-[#FAFAFA] hover:text-[#F59E0B]"
                      >
                        {ministryNameMap.get(row.slug) || row.slug}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatIndianNumber(row.pending)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#FB7185]">
                      {formatIndianNumber(row.over21Days)}
                    </td>
                  </tr>
                ))}

              {annexTab === 'highTime' &&
                series.annexures.highAvgClosingTime.map((row) => (
                  <tr key={row.slug} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 font-mono text-xs text-[#71717A]">#{row.rank}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectMinistry(row.slug)}
                        className="text-left font-medium text-[#FAFAFA] hover:text-[#F59E0B]"
                      >
                        {ministryNameMap.get(row.slug) || row.slug}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatIndianNumber(row.disposed)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#FB7185]">
                      {row.avgDays} {t.common.days}
                    </td>
                  </tr>
                ))}

              {annexTab === 'lowTime' &&
                series.annexures.lowAvgClosingTime.map((row) => (
                  <tr key={row.slug} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 font-mono text-xs text-[#71717A]">#{row.rank}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectMinistry(row.slug)}
                        className="text-left font-medium text-[#FAFAFA] hover:text-[#F59E0B]"
                      >
                        {ministryNameMap.get(row.slug) || row.slug}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatIndianNumber(row.disposed)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#34D399]">
                      {row.avgDays} {t.common.days}
                    </td>
                  </tr>
                ))}

              {annexTab === 'appealPend' &&
                series.annexures.maxAppealPendency.map((row) => (
                  <tr key={row.slug} className="hover:bg-[#1C1C21]">
                    <td className="py-3 px-4 font-mono text-xs text-[#71717A]">#{row.rank}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectMinistry(row.slug)}
                        className="text-left font-medium text-[#FAFAFA] hover:text-[#F59E0B]"
                      >
                        {ministryNameMap.get(row.slug) || row.slug}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#E4E4E7]">
                      {formatIndianNumber(row.receipts)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#F59E0B]">
                      {formatIndianNumber(row.pending)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Secretary Review Meetings Summary */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3">
        <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
          {t.trends.reviewsTitle}
        </h2>
        <p className="text-xs font-mono text-[#F59E0B]">{t.trends.reviewsSummary}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
          {series.secretaryReviewMeetings.julyBreakdown.map((rev) => (
            <button
              key={rev.slug}
              type="button"
              onClick={() => onSelectMinistry(rev.slug)}
              className="text-left p-3 rounded-md bg-[#09090B] border border-[#27272A] hover:border-[#F59E0B]/70"
            >
              <div className="text-xs font-medium text-[#FAFAFA]">
                {ministryNameMap.get(rev.slug) || rev.name}
              </div>
              <div className="text-[11px] font-mono text-[#A1A1AA] mt-1">
                {rev.meetings} {lang === 'hi' ? 'बैठक' : 'meeting(s)'} · {rev.chairedBy}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Chapter 11 Verified Resolution Case Studies */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAFAFA]">
            {t.trends.storiesTitle}
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-0.5">{t.trends.storiesSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {series.successStories.map((story, idx) => {
            const hi = SUCCESS_STORIES_HI[idx];
            return (
              <article
                key={story.title}
                className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#FAFAFA] leading-snug">
                    {lang === 'hi' && hi ? hi.title : story.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#34D399] shrink-0">
                    {story.amount}
                  </span>
                </div>
                <p className="text-xs text-[#D4D4D8] leading-relaxed">
                  {lang === 'hi' && hi ? hi.summary : story.summary}
                </p>
                <div className="pt-2 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A1A1AA]">
                  <button
                    type="button"
                    onClick={() => onSelectMinistry(story.ministrySlug)}
                    className="text-[#F59E0B] hover:underline"
                  >
                    {ministryNameMap.get(story.ministrySlug) || story.ministryName} →
                  </button>
                  <span>
                    {t.trends.turnaroundLabel}{' '}
                    <strong className="text-[#FAFAFA]">
                      {lang === 'hi' && hi ? hi.turnaround : story.turnaround}
                    </strong>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
