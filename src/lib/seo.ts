import type { AppView, CompiledMinistry, LangCode } from '../types/data';
import { getMinistryDisplayName } from '../i18n/ministries_hi';

const SITE_ORIGIN = 'https://public-accountability-hub.netlify.app';

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updateDynamicSeo(options: {
  view: AppView;
  lang: LangCode;
  periodLabel: string;
  activeMinistry?: CompiledMinistry | null;
  comparePair?: [CompiledMinistry | null, CompiledMinistry | null];
}) {
  const { view, lang, periodLabel, activeMinistry, comparePair } = options;

  let title = `Public Accountability Hub — India CPGRAMS & GRAI Data (${periodLabel})`;
  let description =
    'Verified DARPG CPGRAMS Monthly Report No. 51 (July 2026) analytics across all 90 Central Ministries, 11 GRAI indicators, 36-State registrations, and 2026 grievance trends.';
  let canonicalPath = '/';

  if (view === 'ministry' && activeMinistry) {
    const mName = getMinistryDisplayName(activeMinistry.slug, activeMinistry.name, lang);
    title = `${mName} — GRAI ${activeMinistry.graiScore.toFixed(3)} (${periodLabel}) | Public Accountability Hub`;
    description = `Verified ${periodLabel} DARPG CPGRAMS scorecard for ${activeMinistry.name}: GRAI Score ${activeMinistry.graiScore.toFixed(3)} (Group ${activeMinistry.group} Rank #${activeMinistry.graiRank}), Avg. disposal ${activeMinistry.indicators.avgDisposalDays} days.`;
    canonicalPath = `/?view=ministry&slug=${encodeURIComponent(activeMinistry.slug)}`;
  } else if (view === 'compare' && comparePair?.[0] && comparePair?.[1]) {
    title = `${comparePair[0].name} vs ${comparePair[1].name} | Public Accountability Hub`;
    description = `Side-by-side verified July 2026 GRAI comparison of ${comparePair[0].name} (${comparePair[0].graiScore.toFixed(3)}) vs ${comparePair[1].name} (${comparePair[1].graiScore.toFixed(3)}).`;
    canonicalPath = `/?view=compare&m1=${encodeURIComponent(comparePair[0].slug)}&m2=${encodeURIComponent(comparePair[1].slug)}`;
  } else if (view === 'leaderboard') {
    title = `90 Central Ministries GRAI Leaderboard (${periodLabel}) | Public Accountability Hub`;
    canonicalPath = '/?view=leaderboard';
  } else if (view === 'trends') {
    title = `2026 National Grievance Trends & Citizen Friction | Public Accountability Hub`;
    canonicalPath = '/?view=trends';
  } else if (view === 'map') {
    title = `India State & UT CPGRAMS Accountability Map | Public Accountability Hub`;
    canonicalPath = '/?view=map';
  } else if (view === 'rti') {
    title = `RTI Disclosures (CIC) & MPLADS Public Funds | Public Accountability Hub`;
    canonicalPath = '/?view=rti';
  } else if (view === 'methodology') {
    title = `GRAI Methodology & 11 Official Formulas | Public Accountability Hub`;
    canonicalPath = '/?view=methodology';
  }

  document.title = title;
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = `${SITE_ORIGIN}${canonicalPath}`;
  }
}

export function exportMinistriesCsv(ministries: CompiledMinistry[], periodLabel: string) {
  const headers = [
    'Group',
    'GRAI Rank',
    'Ministry / Department',
    'GRAI Score',
    'Efficiency (45%)',
    'Feedback (30%)',
    'Domain (15%)',
    'Org Commitment (10%)',
    'July Receipts',
    'Avg Disposal Days',
    'ATR Within 21d (%)',
    'Appeals Filed (%)',
    'Jan-Jul Cum Pending',
    'Official Source',
  ];

  const escapeCsv = (val: string | number | null | undefined) => {
    const str = val === null || val === undefined ? '' : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = ministries.map((m) =>
    [
      m.group,
      m.graiRank,
      m.name,
      m.graiScore.toFixed(3),
      m.dimensions.efficiency.toFixed(3),
      m.dimensions.feedback.toFixed(3),
      m.dimensions.domain.toFixed(3),
      m.dimensions.orgCommitment.toFixed(3),
      m.raw.receipts,
      m.indicators.avgDisposalDays,
      m.indicators.atrWithin21dPct ?? '',
      m.indicators.appealsFiledPct ?? '',
      m.annexure.cumPending ?? '<1000',
      `DARPG CPGRAMS Monthly Report (${periodLabel}) - https://darpg.gov.in/`,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csv = [headers.map(escapeCsv).join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `public-accountability-hub-${periodLabel.toLowerCase().replace(/\s+/g, '-')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
