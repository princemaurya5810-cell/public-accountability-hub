export type LangCode = 'en' | 'hi';

export type AppView =
  | 'overview'
  | 'leaderboard'
  | 'compare'
  | 'trends'
  | 'ministry'
  | 'map'
  | 'rti'
  | 'methodology';

export type TopModuleId = 'central' | 'states' | 'rti';

export type MinistryGroupFilter = 'ALL' | 'A' | 'B';

export type PerformancePreset =
  | 'default'
  | 'top10'
  | 'bottom10'
  | 'highestVolume'
  | 'longestDisposal'
  | 'over21Pending';

export type ProblemTagId =
  | 'all'
  | 'bank-upi'
  | 'pf-salary'
  | 'train-railway'
  | 'post-ippb'
  | 'aadhaar'
  | 'income-tax'
  | 'housing-pmay'
  | 'pension'
  | 'telecom';

export interface ManifestPeriodEntry {
  period: string;
  year: number;
  shortLabel: string;
  label: string;
  reportNumber?: number | null;
  displayLabel: string;
  source: string;
  sourceUrl: string;
  file: string;
  recordCount?: number;
  lastUpdated?: string;
  isLatest?: boolean;
}

export interface PendingArchivePeriod {
  period: string;
  label: string;
  status: 'archive_sync_pending';
}

export interface ManifestModuleInfo {
  id: string;
  label: string;
  status: 'live' | 'partial_live' | 'awaiting_data' | 'awaiting_verified_dataset';
  latestPeriod: string | null;
  latestLabel: string;
  latestFile?: string;
  activeFile?: string;
  topoFile?: string;
  institutionsFile?: string;
  seriesFile?: string;
  categoriesFile?: string;
  sourceUrl: string;
  recordCount: number;
  years: Record<string, ManifestPeriodEntry[]>;
  periods: ManifestPeriodEntry[];
  pendingArchivePeriods?: PendingArchivePeriod[];
}

export interface ManifestData {
  schemaVersion: string;
  site: string;
  generatedAt: string;
  officialPortalUrl: string;
  modules: {
    central: ManifestModuleInfo;
    states: ManifestModuleInfo;
    rti: ManifestModuleInfo;
    mplads: ManifestModuleInfo;
  };
}

export interface Institution {
  id: number;
  slug: string;
  name: string;
  shortCode: string;
  group: 'A' | 'B';
}

export interface MinistryDimensions {
  efficiency: number;
  feedback: number;
  domain: number;
  orgCommitment: number;
}

export interface MinistryRawMetrics {
  broughtForward: number;
  receipts: number;
  resolvedWithinTimeline: number;
  resolvedWithAtrWithinTimeline: number;
  appealsBroughtForward: number;
  appealsReceipts: number;
  appealsResolved30d: number;
  corruptionBF: number;
  corruptionReceipts: number;
  corruptionResolved: number;
  avgResolutionDays: number;
  grosMapped: number;
  grosPendingOver100Beyond21d: number;
  activeGros: number;
  resolvedAfterDedup: number;
  feedbackResolved: number;
  feedbackTotal: number;
  urgentBF: number;
  urgentReceipts: number;
  urgentResolved: number;
  othersCategory: number;
}

export interface MinistryIndicators {
  atrWithin21dPct: number | null;
  appealsRedressed30dPct: number | null;
  corruptionRedressalPct: number | null;
  avgDisposalDays: number;
  groPendencyOver100Pct: number | null;
  appealsFiledPct: number | null;
  feedbackResolvedPct: number | null;
  urgentResolutionPct: number | null;
  othersCategoryPct: number | null;
  grievancesPerGro: number | null;
  activeGrosPct: number | null;
}

export interface MinistryScores {
  atrWithin21d: number | null;
  appealsRedressed30d: number | null;
  corruptionRedressal: number | null;
  avgDisposalTime: number | null;
  groPendencyOver100: number | null;
  appealsFiled: number | null;
  feedbackResolved: number | null;
  urgentResolution: number | null;
  categorisationAdequacy: number | null;
  grievancesPerGroNorm: number | null;
  activeGros: number | null;
}

export interface MinistryNotes {
  avgTimeOver21Days: boolean;
  noOnlineFeedback: boolean;
  noAppeals: boolean;
}

export interface MinistryMetrics {
  group: 'A' | 'B';
  graiRank: number;
  graiScore: number;
  dimensions: MinistryDimensions;
  raw: MinistryRawMetrics;
  indicators: MinistryIndicators;
  scores: MinistryScores;
  notes: MinistryNotes;
}

export interface NationalSnapshot {
  received: number;
  disposed: number;
  pending: number;
  pendingUnder21DaysPct: number;
  avgRedressalDays: number;
  newUsers: number;
  newUsersTop3SharePct: number;
  consecutiveMonthsOver1Lakh: number;
  cscReceipts: number;
  cscDisposed: number;
  cscPending: number;
  appealsReceived: number;
  appealsDisposed: number;
  appealsPending: number;
  appealsAvgClosingDays: number;
  appealsOver30DaysCount: number;
  highestVolumeSpotlight: Array<{
    slug: string;
    name: string;
    portalGrievances: number;
  }>;
  highestVolumeSharePct: number;
  normalizationRemovedSince: string;
  feedbackCaveat: string;
}

export interface CentralPeriodDataset {
  month: string;
  label: string;
  reportNumber: number;
  source: string;
  period: string;
  national: NationalSnapshot;
  ratioNormalization: { max: number; min: number };
  ministries: Record<string, MinistryMetrics>;
}

export interface CompiledMinistry extends Institution, MinistryMetrics {
  momScoreDelta: number | null;
  momRankDelta: number | null;
  annexure: {
    cumReceipts: number | null;
    cumDisposal: number | null;
    cumPending: number | null;
    cumPendingRank: number | null;
    over21Days: number | null;
    over21DaysRank: number | null;
    cumAvgClosingDays: number | null;
    cumAvgClosingNote: string | null;
    appealPending: number | null;
    appealPendingRank: number | null;
    appealAvgClosingDays: number | null;
    appealMaxPct: number | null;
    julyReviewMeetings: number;
    julyReviewChair: string | null;
    newCategorisationLiveDate: string | null;
  };
  recurringCategories: FrictionCategory[];
}

export interface FrictionCategory {
  rank: number;
  ministryCode: string;
  ministrySlug: string;
  ministryName: string;
  category: string;
  plainTitle: string;
  yearly: Record<string, number>;
  total: number;
  taxonomyNote: boolean;
  summary: string;
  citizenFeedback: string;
}

export interface CategoriesData {
  source: string;
  period: string;
  totalFourYearGrievances: number;
  sampleNote: string;
  caveat2025: string;
  categories: FrictionCategory[];
}

export interface SuccessStory {
  title: string;
  ministrySlug: string;
  ministryName: string;
  routingPath: string;
  amount: string;
  turnaround: string;
  summary: string;
}

export interface SeriesData {
  source: string;
  period: string;
  cumulativeOverview: {
    grievancesBroughtForward: number;
    grievancesNewReceipts: number;
    grievancesTotalDisposal: number;
    grievancesPending: number;
    appealsBroughtForward: number;
    appealsReceipts: number;
    appealsDisposal: number;
    appealsPending: number;
    appealsAvgClosingDays: number;
    appealsOver30DaysMinistriesCount: number;
    newUsersTotal2026: number;
    cscJulyReceipts: number;
    cscJulyDisposed: number;
    cscJulyPending: number;
  };
  monthlyGrievances: Array<{ month: string; received: number; disposal: number; pendency: number }>;
  monthlyAppeals: Array<{ month: string; receipts: number; disposal: number; pending: number }>;
  monthlyNewUsers: Array<{ month: string; label: string; users: number }>;
  monthlyCscGrievances: Array<{ month: string; count: number }>;
  stateNewUsersJuly2026: Array<{ state: string; users: number }>;
  secretaryReviewMeetings: {
    cumulativePeriod: string;
    cumulativeMeetings: number;
    cumulativeCasesResolved: number;
    cumulativePolicyIssues: number;
    cumulativeUnresolvedCases: number;
    julyMeetings: number;
    julyCasesResolved: number;
    julyUnresolvedCases: number;
    julyPolicyIssues: number;
    julyBreakdown: Array<{ slug: string; name: string; meetings: number; chairedBy: string }>;
  };
  categorisationRollout: {
    analysisCompleted: number;
    liveCount: number;
    omDate: string;
    uniformKeyCategories: string[];
    liveMinistries: Array<{ slug: string; liveDate: string }>;
  };
  annexures: {
    maxReceipts: Array<{ rank: number; slug: string; bf: number; receipts: number; total: number; disposal: number; pending: number }>;
    pendingOver1000: Array<{ rank: number; slug: string; bf: number; receipts: number; total: number; disposal: number; pending: number }>;
    pendingOver21Days: Array<{ rank: number; slug: string; pending: number; over21Days: number }>;
    highAvgClosingTime: Array<{ rank: number; slug: string; disposed: number; avgDays: number }>;
    lowAvgClosingTime: Array<{ rank: number; slug: string; disposed: number; avgDays: number }>;
    maxAppealPendency: Array<{ rank: number; slug: string; bf: number; receipts: number; total: number; disposal: number; pending: number }>;
    lowestAppealClosingTime: Array<{ rank: number; slug: string; disposed: number; avgDays: number }>;
    maxAppealPercentage: Array<{ rank: number; slug: string; totalGrievances: number; disposed: number; appealsReceived: number; pctAppeals: number }>;
  };
  successStories: SuccessStory[];
}

export interface StateRecord {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  type: 'State' | 'UT';
  received: number | null;
  disposed: number | null;
  pending: number | null;
  disposalRate: number | null;
  newUsersJuly2026?: number | null;
  status: string;
}

export interface StatesDataset {
  schemaVersion: string;
  reportMonth: string | null;
  reportLabel: string;
  source: string;
  status: string;
  note: string;
  statesData: Record<string, StateRecord>;
}

export interface RtiDataset {
  schemaVersion: string;
  module: string;
  status: 'live' | 'awaiting_verified_dataset';
  statusLabel: string;
  reportPeriod: string | null;
  source: string;
  note: string;
  cicRti: {
    status: string;
    period: string | null;
    summary: {
      requestsReceived: number | null;
      requestsDisposed: number | null;
      rejectionRatePct: number | null;
      firstAppealsFiled: number | null;
      secondAppealsPendingCic: number | null;
      penaltiesImposedInr: number | null;
    };
    publicAuthorities: Array<{
      authority: string;
      received: number;
      disposed: number;
      rejectionRatePct: number;
      firstAppeals: number;
    }>;
  };
  mplads: {
    status: string;
    period: string | null;
    summary: {
      fundsAllocatedCrore: number | null;
      fundsReleasedCrore: number | null;
      expenditureCrore: number | null;
      utilizationPct: number | null;
      worksSanctioned: number | null;
      worksCompleted: number | null;
    };
    states: Array<{
      state: string;
      allocatedCrore: number;
      releasedCrore: number;
      expenditureCrore: number;
      utilizationPct: number;
    }>;
  };
}
