import type {
  CategoriesData,
  CentralPeriodDataset,
  CompiledMinistry,
  Institution,
  ManifestData,
  ManifestPeriodEntry,
  RtiDataset,
  SeriesData,
  StateRecord,
  StatesDataset,
} from '../types/data';
import { STATE_NAMES_HI } from '../i18n/glossary';

const fetchCache = new Map<string, Promise<unknown>>();

async function fetchJsonCached<T>(path: string): Promise<T> {
  const cached = fetchCache.get(path);
  if (cached) return cached as Promise<T>;

  const promise = fetch(path, { cache: 'default' }).then(async (res) => {
    if (!res.ok) {
      fetchCache.delete(path);
      throw new Error(`Failed to fetch ${path} (HTTP ${res.status})`);
    }
    return (await res.json()) as T;
  });

  fetchCache.set(path, promise);
  return promise;
}

export function loadManifest(): Promise<ManifestData> {
  return fetchJsonCached<ManifestData>('/data/manifest.json');
}

export function loadInstitutions(file = '/data/institutions.json'): Promise<Institution[]> {
  return fetchJsonCached<Institution[]>(file);
}

export function loadCentralPeriod(file: string): Promise<CentralPeriodDataset> {
  return fetchJsonCached<CentralPeriodDataset>(file);
}

export function loadSeries(file = '/data/series.json'): Promise<SeriesData> {
  return fetchJsonCached<SeriesData>(file);
}

export function loadCategories(file = '/data/categories.json'): Promise<CategoriesData> {
  return fetchJsonCached<CategoriesData>(file);
}

export function loadStatesDataset(file = '/data/states/placeholder.json'): Promise<StatesDataset> {
  return fetchJsonCached<StatesDataset>(file);
}

export function loadRtiDataset(file = '/data/rti/placeholder.json'): Promise<RtiDataset> {
  return fetchJsonCached<RtiDataset>(file);
}

export function loadIndiaTopoJson(file = '/data/maps/india-states.topo.json'): Promise<unknown> {
  return fetchJsonCached<unknown>(file);
}

/**
 * Canonical state/UT slugifier ensuring exact match between:
 * - public/data/series.json (stateNewUsersJuly2026)
 * - public/data/states/*.json
 * - public/data/maps/india-states.topo.json
 * - src/i18n/glossary.ts (STATE_NAMES_HI)
 */
const STATE_SLUG_ALIASES: Record<string, string> = {
  'andaman-nicobar-islands': 'andaman-and-nicobar-islands',
  'andaman-and-nicobar': 'andaman-and-nicobar-islands',
  'andaman-and-nicobar-island': 'andaman-and-nicobar-islands',
  'dadra-nagar-haveli-and-daman-diu': 'dadra-and-nagar-haveli-and-daman-and-diu',
  'dadra-and-nagar-haveli-daman-and-diu': 'dadra-and-nagar-haveli-and-daman-and-diu',
  'daman-and-diu': 'dadra-and-nagar-haveli-and-daman-and-diu',
  'dadra-and-nagar-haveli': 'dadra-and-nagar-haveli-and-daman-and-diu',
  'nct-of-delhi': 'delhi',
  'new-delhi': 'delhi',
  'jammu-kashmir': 'jammu-and-kashmir',
  'jammu-and-kashmir': 'jammu-and-kashmir',
  orissa: 'odisha',
  pondicherry: 'puducherry',
  uttaranchal: 'uttarakhand',
  'telengana': 'telangana',
};

export function normalizeStateSlug(rawName: string): string {
  const base = rawName
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
  return STATE_SLUG_ALIASES[base] || base;
}

/**
 * Merge verified July 2026 State/UT New User Registrations (from DARPG Report No. 51
 * in series.json) onto the 36-State records from statesDataset without fabricating
 * any Received/Disposed/Pending grievance splits.
 */
export function mergeStatesWithLiveUsers(
  statesDataset: StatesDataset,
  series: SeriesData
): Record<string, StateRecord> {
  const merged: Record<string, StateRecord> = {};

  for (const [slug, rec] of Object.entries(statesDataset.statesData || {})) {
    const canonical = normalizeStateSlug(slug);
    merged[canonical] = {
      ...rec,
      slug: canonical,
      nameHi: rec.nameHi || STATE_NAMES_HI[canonical] || rec.name,
      newUsersJuly2026: rec.newUsersJuly2026 ?? null,
    };
  }

  for (const row of series.stateNewUsersJuly2026 || []) {
    const canonical = normalizeStateSlug(row.state);
    if (merged[canonical]) {
      merged[canonical] = {
        ...merged[canonical],
        newUsersJuly2026: row.users,
      };
    } else {
      merged[canonical] = {
        id: canonical,
        slug: canonical,
        name: row.state,
        nameHi: STATE_NAMES_HI[canonical] || row.state,
        type: 'State',
        received: null,
        disposed: null,
        pending: null,
        disposalRate: null,
        newUsersJuly2026: row.users,
        status: 'users_live_grievance_sync_pending',
      };
    }
  }

  return merged;
}

export function findPreviousPeriodEntry(
  periods: ManifestPeriodEntry[],
  activePeriod: string
): ManifestPeriodEntry | null {
  const sorted = [...periods].sort((a, b) => b.period.localeCompare(a.period));
  const idx = sorted.findIndex((p) => p.period === activePeriod);
  if (idx === -1 || idx + 1 >= sorted.length) return null;
  return sorted[idx + 1];
}

/**
 * Joins all 90 Institutions + active period GRAI metrics + optional previous period MoM deltas
 * + Jan–Jul 2026 annexures + Secretary review meetings + categorisation rollout + Chapter 5 friction.
 */
export function compileMinistries(
  institutions: Institution[],
  currentPeriod: CentralPeriodDataset,
  previousPeriod: CentralPeriodDataset | null,
  series: SeriesData | null,
  categories: CategoriesData | null
): CompiledMinistry[] {
  const maxReceiptsMap = new Map(series?.annexures.maxReceipts.map((r) => [r.slug, r]) || []);
  const pending1000Map = new Map(series?.annexures.pendingOver1000.map((r) => [r.slug, r]) || []);
  const over21Map = new Map(series?.annexures.pendingOver21Days.map((r) => [r.slug, r]) || []);
  const highTimeMap = new Map(series?.annexures.highAvgClosingTime.map((r) => [r.slug, r]) || []);
  const lowTimeMap = new Map(series?.annexures.lowAvgClosingTime.map((r) => [r.slug, r]) || []);
  const appealPendMap = new Map(series?.annexures.maxAppealPendency.map((r) => [r.slug, r]) || []);
  const appealTimeMap = new Map(series?.annexures.lowestAppealClosingTime.map((r) => [r.slug, r]) || []);
  const appealPctMap = new Map(series?.annexures.maxAppealPercentage.map((r) => [r.slug, r]) || []);
  const reviewMap = new Map(series?.secretaryReviewMeetings.julyBreakdown.map((r) => [r.slug, r]) || []);
  const catLiveMap = new Map(series?.categorisationRollout.liveMinistries.map((r) => [r.slug, r.liveDate]) || []);

  const catsBySlug = new Map<string, CategoriesData['categories']>();
  for (const cat of categories?.categories || []) {
    const existing = catsBySlug.get(cat.ministrySlug) || [];
    existing.push(cat);
    catsBySlug.set(cat.ministrySlug, existing);
  }

  return institutions
    .filter((inst) => Boolean(currentPeriod.ministries[inst.slug]))
    .map((inst) => {
      const m = currentPeriod.ministries[inst.slug];
      const prev = previousPeriod?.ministries[inst.slug];

      const momScoreDelta =
        prev && typeof prev.graiScore === 'number'
          ? Number((m.graiScore - prev.graiScore).toFixed(4))
          : null;
      const momRankDelta =
        prev && typeof prev.graiRank === 'number' ? prev.graiRank - m.graiRank : null;

      const rMax = maxReceiptsMap.get(inst.slug);
      const rPend = pending1000Map.get(inst.slug);
      const rOver21 = over21Map.get(inst.slug);
      const rHigh = highTimeMap.get(inst.slug);
      const rLow = lowTimeMap.get(inst.slug);
      const rAppPend = appealPendMap.get(inst.slug);
      const rAppTime = appealTimeMap.get(inst.slug);
      const rAppPct = appealPctMap.get(inst.slug);
      const rRev = reviewMap.get(inst.slug);

      const cumReceipts = rMax?.receipts ?? rPend?.receipts ?? null;
      const cumDisposal = rMax?.disposal ?? rPend?.disposal ?? null;
      const cumPending = rPend?.pending ?? rMax?.pending ?? rOver21?.pending ?? null;

      return {
        ...inst,
        ...m,
        momScoreDelta,
        momRankDelta,
        annexure: {
          cumReceipts,
          cumDisposal,
          cumPending,
          cumPendingRank: rPend?.rank ?? null,
          over21Days: rOver21?.over21Days ?? null,
          over21DaysRank: rOver21?.rank ?? null,
          cumAvgClosingDays: rHigh?.avgDays ?? rLow?.avgDays ?? null,
          cumAvgClosingNote: rHigh
            ? `Highest closing time (#${rHigh.rank} in Annexure 1.4)`
            : rLow
              ? `Fastest closing time (#${rLow.rank} in Annexure 1.5)`
              : null,
          appealPending: rAppPend?.pending ?? null,
          appealPendingRank: rAppPend?.rank ?? null,
          appealAvgClosingDays: rAppTime?.avgDays ?? null,
          appealMaxPct: rAppPct?.pctAppeals ?? null,
          julyReviewMeetings: rRev?.meetings ?? 0,
          julyReviewChair: rRev?.chairedBy ?? null,
          newCategorisationLiveDate: catLiveMap.get(inst.slug) ?? null,
        },
        recurringCategories: catsBySlug.get(inst.slug) || [],
      };
    });
}

export function formatIndianNumber(val: number | null | undefined, fallback = 'N/A'): string {
  if (val === null || val === undefined || Number.isNaN(val)) return fallback;
  return new Intl.NumberFormat('en-IN').format(val);
}

export function formatScore(val: number | null | undefined, digits = 3, fallback = 'N/A'): string {
  if (val === null || val === undefined || Number.isNaN(val)) return fallback;
  return val.toFixed(digits);
}

export function formatPct(val: number | null | undefined, digits = 1, fallback = 'N/A'): string {
  if (val === null || val === undefined || Number.isNaN(val)) return fallback;
  return `${val.toFixed(digits)}%`;
}
