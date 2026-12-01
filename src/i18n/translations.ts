import type { LangCode } from '../types/data';

export interface TranslationDictionary {
  siteName: string;
  sourceCitation: string;
  disclaimer: string;
  modules: {
    central: string;
    states: string;
    rti: string;
    liveTag: string;
    partialTag: string;
    readyTag: string;
  };
  nav: {
    overview: string;
    leaderboard: string;
    compare: string;
    trends: string;
    methodology: string;
    map: string;
    rti: string;
  };
  common: {
    backToOverview: string;
    verifySource: string;
    copyCitation: string;
    copyShareLink: string;
    downloadCsv: string;
    downloadPng: string;
    swipeTableHint: string;
    awaitingDataset: string;
    archiveSyncPending: string;
    dataNotPublished: string;
    copiedCitation: string;
    copiedLink: string;
    csvExported: string;
    pngDownloaded: string;
    langSwitched: string;
    days: string;
    loadingView: string;
    clearFilters: string;
    openReportCard: string;
    compareNow: string;
    close: string;
    reset: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    cadencePrefix: string;
    searchPlaceholder: string;
    askAction: string;
    searchEmpty: string;
    problemStripLabel: string;
    problemStripHint: string;
    guideToggle: string;
    guideQ1: string;
    guideA1: string;
    guideQ2: string;
    guideA2: string;
    guideQ3: string;
    guideA3: string;
  };
  kpi: {
    received: string;
    receivedSub: string;
    disposed: string;
    disposedSub: string;
    pending: string;
    pendingSub: string;
    avgDays: string;
    avgDaysSub: string;
    newUsers: string;
    newUsersSub: string;
  };
  filters: {
    toggleLabel: string;
    periodLabel: string;
    groupLabel: string;
    groupAll: string;
    groupA: string;
    groupB: string;
    presetLabel: string;
    presetDefault: string;
    presetTop10: string;
    presetBottom10: string;
    presetHighestVolume: string;
    presetLongestDisposal: string;
    presetOver21Pending: string;
    searchLabel: string;
    searchInputPlaceholder: string;
    showingCount: string;
  };
  overview: {
    snapshotTitle: string;
    exploreTitle: string;
    leaderboardCardTitle: string;
    leaderboardCardDesc: string;
    compareCardTitle: string;
    compareCardDesc: string;
    trendsCardTitle: string;
    trendsCardDesc: string;
    mapCardTitle: string;
    mapCardDesc: string;
    rtiCardTitle: string;
    rtiCardDesc: string;
    methodologyCardTitle: string;
    methodologyCardDesc: string;
    spotlightTitle: string;
    topGroupA: string;
    topGroupB: string;
    highVolumeTitle: string;
    highVolumeNote: string;
  };
  leaderboard: {
    title: string;
    subtitle: string;
    colRank: string;
    colMinistry: string;
    colScore: string;
    colDelta: string;
    colReceipts: string;
    colPending: string;
    colAvgDays: string;
    colWithin21: string;
    colAppeals: string;
    under1000: string;
    footnote: string;
  };
  compare: {
    title: string;
    subtitle: string;
    firstLabel: string;
    secondLabel: string;
    swap: string;
    metricCol: string;
    dimensionSection: string;
    indicatorSection: string;
    summarySection: string;
    graiScore: string;
    graiRank: string;
    groupLabel: string;
    julyReceipts: string;
    avgDisposal: string;
    cumPending: string;
    deltaCol: string;
  };
  detail: {
    backToLeaderboard: string;
    officialScore: string;
    officialRank: string;
    outOfOne: string;
    dimensionsTitle: string;
    indicatorsTitle: string;
    colIndicator: string;
    colWeight: string;
    colActual: string;
    colScore: string;
    annexureTitle: string;
    cumReceipts: string;
    cumDisposal: string;
    cumPending: string;
    pendingOver21: string;
    appealPending: string;
    reviewMeetings: string;
    categorisationLive: string;
    recurringIssuesTitle: string;
    caveatNoFeedback: string;
    caveatOver21: string;
    caveatNoAppeals: string;
  };
  trends: {
    title: string;
    subtitle: string;
    monthlyTitle: string;
    monthlyDesc: string;
    appealsTitle: string;
    appealsDesc: string;
    pendingSplitTitle: string;
    under21Label: string;
    over21Label: string;
    top3ShareTitle: string;
    otherMinistriesLabel: string;
    cscTitle: string;
    stateUsersTitle: string;
    frictionTitle: string;
    frictionSubtitle: string;
    taxonomyCaveatTitle: string;
    citizenFeedbackLabel: string;
    annexuresTitle: string;
    tabOver21: string;
    tabHighTime: string;
    tabLowTime: string;
    tabAppealPend: string;
    storiesTitle: string;
    storiesSubtitle: string;
    routingLabel: string;
    amountLabel: string;
    turnaroundLabel: string;
    reviewsTitle: string;
    reviewsSummary: string;
  };
  map: {
    kicker: string;
    title: string;
    subtitle: string;
    metricNewUsers: string;
    metricReceived: string;
    metricDisposed: string;
    metricPending: string;
    liveBannerTitle: string;
    liveBannerDesc: string;
    syncPendingPillNote: string;
    quickJumpLabel: string;
    quickJumpPlaceholder: string;
    tapHint: string;
    legendActive: string;
    legendScalePrefix: string;
    drawerState: string;
    drawerUt: string;
    drawerNewUsers: string;
    drawerReceived: string;
    drawerDisposed: string;
    drawerPending: string;
    drawerDisposalRate: string;
    drawerSyncPending: string;
    drawerGrievanceNote: string;
    sourceNote: string;
    topStatesTitle: string;
  };
  rti: {
    kicker: string;
    title: string;
    subtitle: string;
    awaitingBannerTitle: string;
    awaitingBannerDesc: string;
    tabCic: string;
    tabMplads: string;
    cicTitle: string;
    cicDesc: string;
    kpiRtiReceived: string;
    kpiRtiDisposed: string;
    kpiRtiRejection: string;
    kpiRtiPending: string;
    cicTableTitle: string;
    cicColAuth: string;
    cicColRec: string;
    cicColDisp: string;
    cicColRej: string;
    cicColApp: string;
    mpladsTitle: string;
    mpladsDesc: string;
    kpiAllocated: string;
    kpiReleased: string;
    kpiExpenditure: string;
    kpiUtilization: string;
    mpladsTableTitle: string;
    mpladsColState: string;
    mpladsColAlloc: string;
    mpladsColRel: string;
    mpladsColExp: string;
    mpladsColUtil: string;
    pipelineTitle: string;
    pipelineDesc: string;
  };
  methodology: {
    kicker: string;
    title: string;
    subtitle: string;
    caveatsTitle: string;
    caveatNormTitle: string;
    caveatNormDesc: string;
    caveatFeedbackTitle: string;
    caveatFeedbackDesc: string;
    caveat21Title: string;
    caveat21Desc: string;
    formulaTitle: string;
    colDim: string;
    colNo: string;
    colIndicator: string;
    colPolarity: string;
    colWeight: string;
    colFormula: string;
    positive: string;
    negative: string;
  };
  actionHub: {
    title: string;
    subtitle: string;
    cpgramsTitle: string;
    cpgramsNote: string;
    rtiOnlineTitle: string;
    rtiOnlineNote: string;
    cicTitle: string;
    cicNote: string;
    darpgTitle: string;
    darpgNote: string;
    mpladsTitle: string;
    mpladsNote: string;
    ministryPortalLabel: string;
  };
  guide: {
    fabLabel: string;
    title: string;
    subtitle: string;
    badgeLocal: string;
    badgeAi: string;
    welcome: string;
    placeholder: string;
    send: string;
    prompts: string[];
  };
}

const EN: TranslationDictionary = {
  siteName: 'Public Accountability Hub',
  sourceCitation: 'Source: DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51)',
  disclaimer:
    'Independent public-interest data platform. Not affiliated with or endorsed by the Government of India. All metrics are sourced strictly from public official DARPG reports.',
  modules: {
    central: 'Central Ministries',
    states: 'States & India Map',
    rti: 'RTI & Public Funds',
    liveTag: 'Live',
    partialTag: 'Users Live',
    readyTag: 'Sync Ready',
  },
  nav: {
    overview: 'Overview',
    leaderboard: 'Leaderboard',
    compare: 'Compare',
    trends: 'Friction & Trends',
    methodology: 'Methodology',
    map: 'States & India Map',
    rti: 'RTI & Public Funds',
  },
  common: {
    backToOverview: '← Overview',
    verifySource: 'Verify Source ↗',
    copyCitation: 'Copy Citation',
    copyShareLink: 'Copy Share Link',
    downloadCsv: 'Download CSV',
    downloadPng: 'Download PNG',
    swipeTableHint: 'Swipe table →',
    awaitingDataset: 'Awaiting Verified Official Dataset',
    archiveSyncPending: 'Archive Sync Pending',
    dataNotPublished: 'Data not published / N/A',
    copiedCitation: 'Citation copied to clipboard',
    copiedLink: 'Shareable deep-link copied',
    csvExported: 'CSV dataset exported',
    pngDownloaded: 'Watermarked PNG downloaded',
    langSwitched: 'Language switched: English',
    days: 'days',
    loadingView: 'Loading verified dataset view…',
    clearFilters: 'Reset Filters',
    openReportCard: 'Open Ministry Report Card →',
    compareNow: 'Compare Side-by-Side →',
    close: 'Close',
    reset: 'Reset',
  },
  hero: {
    kicker: 'DARPG CPGRAMS Monthly Report No. 51 · July 2026',
    title: 'Official Government Performance & Public Grievance Data — Simplified, Verifiable',
    subtitle:
      'Explore verified GRAI rankings, all 11 performance indicators, 2026 monthly grievance trends, 36-State user registrations, and 4-year citizen friction patterns across all 90 Central Ministries and Departments.',
    cadencePrefix: 'Official Monthly DARPG Release · Active Period:',
    searchPlaceholder:
      'Search 90 ministries in English, Hindi, or Hinglish (e.g., Railways, रेल, PF, UPI, Daak)…',
    askAction: 'Ask Guide',
    searchEmpty: 'No matching ministry found. Try Railways, Banking, PF, Posts, or UIDAI.',
    problemStripLabel: 'Find by everyday citizen issue:',
    problemStripHint: 'Tap a problem tag to jump straight to the responsible ministry',
    guideToggle: 'New here? Understand CPGRAMS, GRAI & the 21-Day Rule in 30 seconds',
    guideQ1: 'What is CPGRAMS?',
    guideA1:
      'India’s Centralised Public Grievance Redress and Monitoring System (pgportal.gov.in) where any citizen can file an official complaint against a Central Ministry or Department.',
    guideQ2: 'What is a GRAI Score (0–1)?',
    guideA2:
      'DARPG’s monthly 0.000–1.000 composite index rating resolution speed (Efficiency 45%), Citizen Feedback (30%), Domain performance (15%), and Officer Commitment (10%).',
    guideQ3: 'What is the 21-Day Mandate?',
    guideA3:
      'Under DARPG 2024 Guidelines, ministries must resolve complaints within 21 days on average. Any ministry averaging >21 days receives 0 points on disposal speed.',
  },
  kpi: {
    received: 'Grievances Received',
    receivedSub: 'Includes 9,475 filed via CSCs',
    disposed: 'Grievances Disposed',
    disposedSub: '49th consecutive month > 1 lakh',
    pending: 'Total Pending',
    pendingSub: '~69% pending < 21 days',
    avgDays: 'Avg. Disposal Time',
    avgDaysSub: 'Mandated ceiling: 21 days',
    newUsers: 'New Users (Jul 2026)',
    newUsersSub: 'Highest in 2026 · Top 3 states: 38%',
  },
  filters: {
    toggleLabel: 'Smart Filters & Time Period',
    periodLabel: 'Reporting Period',
    groupLabel: 'Ministry Group',
    groupAll: 'All 90 Ministries',
    groupA: 'Group A (≥500)',
    groupB: 'Group B (<500)',
    presetLabel: 'Performance Preset',
    presetDefault: 'Official Rank Order',
    presetTop10: 'Top 10 GRAI Score',
    presetBottom10: 'Bottom 10 GRAI Score',
    presetHighestVolume: 'Highest July Receipts',
    presetLongestDisposal: 'Longest Disposal Time',
    presetOver21Pending: '>21 Days Pending',
    searchLabel: 'Instant Fuzzy Search (EN / हिंदी / Hinglish)',
    searchInputPlaceholder: 'Type rail, रेल, bank, pf, daak, UIDAI…',
    showingCount: 'Showing',
  },
  overview: {
    snapshotTitle: 'July 2026 National Snapshot',
    exploreTitle: 'Explore Verified Modules',
    leaderboardCardTitle: '90 Ministries Leaderboard',
    leaderboardCardDesc: 'Filter by Group A/B, presets, or everyday problems with CSV export.',
    compareCardTitle: 'Side-by-Side Compare',
    compareCardDesc: 'Compare any two ministries across 4 GRAI dimensions & 11 indicators.',
    trendsCardTitle: 'Friction & 2026 Trends',
    trendsCardDesc: 'Jan–Jul 2026 charts, 10 recurring friction patterns (2022–2025) & cases.',
    mapCardTitle: 'States & India Map',
    mapCardDesc: 'Local vector India map with live July 2026 36-State registrations.',
    rtiCardTitle: 'RTI & Public Funds',
    rtiCardDesc: 'CIC RTI disclosures, MPLADS tracker & direct official filing links.',
    methodologyCardTitle: 'Methodology & Caveats',
    methodologyCardDesc: 'All 11 GRAI formulas, 21-day mandate & July 2026 feedback notes.',
    spotlightTitle: 'Top Performers vs. Highest-Volume Ministries',
    topGroupA: 'Group A Top 3 (≥500 Grievances)',
    topGroupB: 'Group B Top 3 (<500 Grievances)',
    highVolumeTitle: 'Highest Volume Ministries (July 2026)',
    highVolumeNote:
      'Together these 3 departments received 33% of accounted portal grievances in July 2026 (Key Highlights gross totals).',
  },
  leaderboard: {
    title: 'Central Ministries & Departments Leaderboard',
    subtitle:
      'Verified July 2026 GRAI scores, resolution speed, timely ATR compliance, and Jan–Jul 2026 cumulative pendency across all 90 Ministries.',
    colRank: 'GRAI Rank',
    colMinistry: 'Ministry / Department',
    colScore: 'GRAI Score',
    colDelta: 'MoM Δ',
    colReceipts: 'July Receipts',
    colPending: 'Cum. Pending*',
    colAvgDays: 'Avg. Days',
    colWithin21: '% ATR ≤21d',
    colAppeals: '% Appeals',
    under1000: '<1,000',
    footnote:
      '*Cumulative Pending reflects Annexure 1.3 (Jan–Jul 2026) for ministries with ≥1,000 pending grievances. Ministries below 1,000 are not itemized in Annexure 1.3.',
  },
  compare: {
    title: 'Side-by-Side Ministry Comparison',
    subtitle:
      'Compare any two Central Ministries across official GRAI scores, 4 weighted dimensions, all 11 indicators, and disposal speed.',
    firstLabel: 'First Ministry / Department',
    secondLabel: 'Second Ministry / Department',
    swap: 'Swap',
    metricCol: 'Official Metric',
    dimensionSection: 'Four Weighted GRAI Dimensions',
    indicatorSection: 'All 11 GRAI Indicators',
    summarySection: 'Executive Snapshot',
    graiScore: 'Official GRAI Score',
    graiRank: 'Official GRAI Rank',
    groupLabel: 'Volume Group',
    julyReceipts: 'July 2026 Receipts',
    avgDisposal: 'Avg. Disposal Time',
    cumPending: 'Cumulative Pending (Jan–Jul)',
    deltaCol: 'Difference (A − B)',
  },
  detail: {
    backToLeaderboard: '← Back to Leaderboard',
    officialScore: 'Official GRAI Score',
    officialRank: 'Official GRAI Rank',
    outOfOne: 'Out of 1.000',
    dimensionsTitle: 'Four GRAI Dimensions (July 2026)',
    indicatorsTitle: 'All 11 GRAI Indicators — Verified Breakdown',
    colIndicator: 'Indicator',
    colWeight: 'Weight',
    colActual: 'Measured Value',
    colScore: 'GRAI Sub-Score',
    annexureTitle: 'Jan–Jul 2026 Cumulative & Governance Context',
    cumReceipts: 'Jan–Jul Cumulative Receipts',
    cumDisposal: 'Jan–Jul Cumulative Disposal',
    cumPending: 'Pending (Annexure 1.3)',
    pendingOver21: 'Pending > 21 Days',
    appealPending: 'Appeals Pending',
    reviewMeetings: 'July Secretary Review Meetings',
    categorisationLive: 'New Categorisation Live Since',
    recurringIssuesTitle: 'Recurring Citizen Friction Categories (2022–2025)',
    caveatNoFeedback:
      'Zero online feedback received in July 2026 — Feedback dimension weighted entirely on % Appeals Filed.',
    caveatOver21:
      'Average disposal time exceeded the 21-day mandate — Disposal Time indicator scored 0.00.',
    caveatNoAppeals: 'Zero appeals recorded in July 2026.',
  },
  trends: {
    title: 'Citizen Friction & 2026 National Trends',
    subtitle:
      'Jan–Jul 2026 monthly volumes, pendency age breakdown, appeals, CSC outreach, Chapter 5 recurring bottlenecks (1,44,334 grievances, 2022–2025), and Chapter 11 resolution cases.',
    monthlyTitle: 'Monthly Grievances Received, Disposed & Pending (Jan–Jul 2026)',
    monthlyDesc: 'Monthly volumes across all Central Ministries and Departments.',
    appealsTitle: 'Monthly Appeals Receipts, Disposal & Pendency (Jan–Jul 2026)',
    appealsDesc: 'Appellate review workload and end-of-month backlog.',
    pendingSplitTitle: 'Pending Age Split — July 2026 (83,866 Cases)',
    under21Label: '< 21 Days Pending (69%)',
    over21Label: '> 21 Days Pending (31%)',
    top3ShareTitle: 'Top 3 High-Volume Ministries Share (July 2026)',
    otherMinistriesLabel: 'Other 87 Ministries (67%)',
    cscTitle: 'Common Service Centre (CSC) Monthly Receipts (Jan–Jul 2026)',
    stateUsersTitle: 'Top 12 States & UTs — New User Registrations (July 2026)',
    frictionTitle: 'Top 10 Recurring Citizen Friction Categories (2022–2025)',
    frictionSubtitle:
      'Chapter 5 analyzes 1,44,334 recurring grievances grounded in ~50 Action Taken Reports (ATRs) and citizen feedback samples per category.',
    taxonomyCaveatTitle: 'Important 2025 Taxonomy Re-Categorisation Note',
    citizenFeedbackLabel: 'Citizen Feedback Pattern:',
    annexuresTitle: 'Jan–Jul 2026 Cumulative Annexures',
    tabOver21: 'Pending >21 Days',
    tabHighTime: 'Longest Closing Time',
    tabLowTime: 'Fastest Closing Time',
    tabAppealPend: 'Highest Appeal Pendency',
    storiesTitle: 'Documented Resolution Case Studies (Chapter 11)',
    storiesSubtitle: 'Verified real citizen resolutions highlighted in DARPG Report No. 51.',
    routingLabel: 'Routing Path:',
    amountLabel: 'Amount / Relief:',
    turnaroundLabel: 'Resolution Time:',
    reviewsTitle: 'Secretary Review Meetings (Feb 2025 – Jul 2026)',
    reviewsSummary: '398 cumulative meetings · 1,878 cases resolved · 63 policy issues identified · 17 meetings in July 2026.',
  },
  map: {
    kicker: 'States & Union Territories · Self-Hosted Vector Map',
    title: 'India State & UT Accountability Map',
    subtitle:
      'Complete official boundaries of all 28 States and 8 Union Territories (including Jammu & Kashmir and Ladakh) bundled locally. Live July 2026 State/UT New User Registrations active today.',
    metricNewUsers: 'New Users (Jul 2026 · Live)',
    metricReceived: 'Received (Sync Pending)',
    metricDisposed: 'Disposed (Sync Pending)',
    metricPending: 'Pending (Sync Pending)',
    liveBannerTitle: 'Live Verified July 2026 State Registrations · Full Grievance Disposal Split: Sync Pending',
    liveBannerDesc:
      'Displaying verified DARPG Report No. 51 July 2026 New User Registrations across all 36 States & UTs (1,07,186 total). State-wise grievance Received/Disposed/Pending splits will activate automatically once verified DARPG State CSV/JSON reports are synced—zero estimated figures are shown.',
    syncPendingPillNote: 'Full Grievance Disposal Split: Sync Pending',
    quickJumpLabel: 'Jump to State / UT',
    quickJumpPlaceholder: 'Select any of 36 States & UTs…',
    tapHint: 'Tap any State or UT to open its Scorecard Drawer & export PNG',
    legendActive: 'Active Layer:',
    legendScalePrefix: 'Verified Range:',
    drawerState: 'State',
    drawerUt: 'Union Territory',
    drawerNewUsers: 'New Users (Jul 2026)',
    drawerReceived: 'Grievances Received',
    drawerDisposed: 'Grievances Disposed',
    drawerPending: 'Grievances Pending',
    drawerDisposalRate: 'Disposal Rate',
    drawerSyncPending: 'Sync Pending',
    drawerGrievanceNote:
      'Full Grievance Disposal Split: Sync Pending. July 2026 CPGRAMS New User Registrations shown above are verified directly from DARPG Report No. 51.',
    sourceNote:
      'Local TopoJSON boundaries (all 28 States & 8 UTs including J&K and Ladakh) · Verified Data: DARPG Report No. 51 (July 2026)',
    topStatesTitle: 'Top States & UTs by July 2026 CPGRAMS New User Registrations',
  },
  rti: {
    kicker: 'Public Transparency · CIC RTI Disclosures & MoSPI MPLADS Funds',
    title: 'RTI & Public Funds Accountability',
    subtitle:
      'Structured accountability workbench ready to render verified Central Information Commission (CIC) RTI disclosures and MPLADS constituency fund utilization as soon as verified datasets are ingested.',
    awaitingBannerTitle: 'Awaiting Verified Official Dataset — Zero Fabricated Numbers',
    awaitingBannerDesc:
      'No placeholder or estimated RTI or MPLADS figures are shown. Commit verified CIC/MPLADS JSON or CSV files into data-inbox/ (via GitHub mobile or desktop) to auto-validate and publish live metrics here.',
    tabCic: 'CIC RTI Disclosures',
    tabMplads: 'MPLADS Public Funds',
    cicTitle: 'Central Information Commission (CIC) — RTI Snapshot',
    cicDesc:
      'Tracks official RTI applications received, disposed, Section 8/9 rejection percentages, first appeals, and second appeals pending before CIC.',
    kpiRtiReceived: 'RTI Requests Received',
    kpiRtiDisposed: 'RTI Requests Disposed',
    kpiRtiRejection: 'Rejection Rate (%)',
    kpiRtiPending: '2nd Appeals Pending (CIC)',
    cicTableTitle: 'Public Authorities — RTI Disposal & Rejection Breakdown',
    cicColAuth: 'Ministry / Public Authority',
    cicColRec: 'Received',
    cicColDisp: 'Disposed',
    cicColRej: 'Rejected (%)',
    cicColApp: '1st Appeals',
    mpladsTitle: 'MPLADS — Constituency Public Fund Utilization',
    mpladsDesc:
      'Tracks official MP Local Area Development Scheme allocations, releases, reported expenditure, and utilization percentage.',
    kpiAllocated: 'Funds Allocated (₹ Cr)',
    kpiReleased: 'Funds Released (₹ Cr)',
    kpiExpenditure: 'Reported Expenditure (₹ Cr)',
    kpiUtilization: 'Utilization (%)',
    mpladsTableTitle: 'State & UT MPLADS Utilization Summary',
    mpladsColState: 'State / Union Territory',
    mpladsColAlloc: 'Allocated (₹ Cr)',
    mpladsColRel: 'Released (₹ Cr)',
    mpladsColExp: 'Expenditure (₹ Cr)',
    mpladsColUtil: 'Utilization (%)',
    pipelineTitle: 'Dual-Track Verified Ingestion Ready',
    pipelineDesc:
      'This module reads /data/manifest.json dynamically and lazy-loads only verified releases. Use the official portals below to file an RTI or verify primary government disclosures directly.',
  },
  methodology: {
    kicker: 'DARPG Report No. 51 · Chapter 3.1 Methodology',
    title: 'GRAI Scoring Formulas & Official July 2026 Caveats',
    subtitle:
      'Every GRAI score is a weighted sum of 4 dimensions and 11 indicators published officially by DARPG. Below are the exact mathematical formulas and methodological changes noted in Report No. 51.',
    caveatsTitle: 'Critical July 2026 Methodological Notes',
    caveatNormTitle: 'Removal of Min–Max Normalization (Since Feb 2026)',
    caveatNormDesc:
      'Since February 2026, DARPG removed cross-ministry min–max normalization on most indicators (retaining it only for Grievances per GRO: Min 0.48, Max 151.88) so scores reflect absolute compliance against targets.',
    caveatFeedbackTitle: 'July 2026 Online-Only Feedback Transition ("Samadhan Didi")',
    caveatFeedbackDesc:
      'During transition to the new multilingual feedback call centre ("Samadhan Didi") in July 2026, only online feedback was counted. Ministries receiving zero online feedback had their Feedback dimension scored entirely via % Appeals Filed.',
    caveat21Title: 'Strict 21-Day Disposal Ceiling',
    caveat21Desc:
      'Ministries averaging more than 21 days to resolve grievances automatically score 0.00 on Average Disposal Time.',
    formulaTitle: 'Complete 11-Indicator GRAI Weight Matrix',
    colDim: 'Dimension',
    colNo: '#',
    colIndicator: 'Indicator',
    colPolarity: 'Polarity',
    colWeight: 'Weight',
    colFormula: 'Official DARPG Formula',
    positive: 'Positive',
    negative: 'Negative',
  },
  actionHub: {
    title: 'Direct Official Citizen Action Hub',
    subtitle: 'Access official Government of India portals directly — zero searching required.',
    cpgramsTitle: 'File Public Grievance (CPGRAMS)',
    cpgramsNote: 'File or track an official grievance on pgportal.gov.in (Official Govt. Portal)',
    rtiOnlineTitle: 'File Online RTI Application',
    rtiOnlineNote: 'Submit a Central Govt. Right to Information request on rtionline.gov.in',
    cicTitle: 'Track RTI Appeals & Decisions (CIC)',
    cicNote: 'Check 2nd appeals, decisions & annual reports on cic.gov.in',
    darpgTitle: 'Official DARPG Monthly Reports Archive',
    darpgNote: 'Download original CPGRAMS monthly PDF reports directly from darpg.gov.in',
    mpladsTitle: 'Track MPLADS Public Funds (MoSPI)',
    mpladsNote: 'Inspect official MP constituency fund releases & works on mplads.mospi.gov.in',
    ministryPortalLabel: 'Official Ministry Portal ↗',
  },
  guide: {
    fabLabel: 'Ask Data Guide',
    title: 'Ask Data Guide',
    subtitle: 'Instant Local Verified JSON Engine (EN / हिंदी / Hinglish)',
    badgeLocal: 'Instant Local · Verified JSON',
    badgeAi: 'AI Grounded · Verified JSON',
    welcome:
      'Ask in English, Hindi, or Hinglish—for example: "Top 5 ministries", "Railways ka score kya hai", "Posts vs Banking compare karo", or "Mera PF atak gaya hai kahan complaint karu?"',
    placeholder: 'Ask in EN, हिंदी or Hinglish…',
    send: 'Ask',
    prompts: [
      'Top 5 ministries',
      'Railways ka score kya hai',
      'Compare Posts vs Railways',
      'Mera PF atak gaya hai',
      'July 2026 total pending',
    ],
  },
};

const HI: TranslationDictionary = {
  siteName: 'पब्लिक अकाउंटेबिलिटी हब (Public Accountability Hub)',
  sourceCitation: 'स्रोत: DARPG CPGRAMS मासिक रिपोर्ट – जुलाई 2026 (रिपोर्ट संख्या 51)',
  disclaimer:
    'स्वतंत्र जनहित डेटा मंच (Independent Platform)। भारत सरकार से संबद्ध या समर्थित नहीं है। सभी आँकड़े सार्वजनिक आधिकारिक DARPG रिपोर्ट से लिए गए हैं।',
  modules: {
    central: 'केंद्रीय मंत्रालय (Central)',
    states: 'राज्य व भारत मानचित्र (India Map)',
    rti: 'RTI व जन निधि (RTI & Funds)',
    liveTag: 'लाइव (Live)',
    partialTag: 'यूज़र लाइव',
    readyTag: 'सिंक तैयार',
  },
  nav: {
    overview: 'सारांश (Overview)',
    leaderboard: 'रैंकिंग (Leaderboard)',
    compare: 'तुलना (Compare)',
    trends: 'रुझान व समस्याएं (Trends)',
    methodology: 'पद्धति (Methodology)',
    map: 'भारत मानचित्र (India Map)',
    rti: 'RTI व जन निधि (RTI & Funds)',
  },
  common: {
    backToOverview: '← मुख्य पृष्ठ (Overview)',
    verifySource: 'स्रोत सत्यापित करें (Verify Source) ↗',
    copyCitation: 'संदर्भ कॉपी करें (Copy Citation)',
    copyShareLink: 'शेयर लिंक कॉपी करें (Copy Link)',
    downloadCsv: 'CSV डाउनलोड करें',
    downloadPng: 'PNG डाउनलोड करें',
    swipeTableHint: 'तालिका दाईं-बाईं स्वाइप करें (Swipe table) →',
    awaitingDataset: 'सत्यापित आधिकारिक डेटासेट की प्रतीक्षा (Awaiting Verified Dataset)',
    archiveSyncPending: 'पुराना अभिलेख सिंक लंबित (Archive Sync Pending)',
    dataNotPublished: 'प्रकाशित नहीं (N/A)',
    copiedCitation: 'आधिकारिक संदर्भ कॉपी हो गया',
    copiedLink: 'शेयर करने योग्य लिंक कॉपी हो गया',
    csvExported: 'CSV फ़ाइल डाउनलोड हो गई',
    pngDownloaded: 'वॉटरमार्क सहित PNG डाउनलोड हो गया',
    langSwitched: 'भाषा बदली गई: हिंदी (द्विभाषी कठिन-शब्द सहायता सहित)',
    days: 'दिन',
    loadingView: 'सत्यापित डेटा लोड हो रहा है…',
    clearFilters: 'फ़िल्टर रीसेट करें (Reset)',
    openReportCard: 'मंत्रालय रिपोर्ट कार्ड खोलें (Open Report Card) →',
    compareNow: 'सीधी तुलना करें (Compare) →',
    close: 'बंद करें',
    reset: 'रीसेट',
  },
  hero: {
    kicker: 'DARPG CPGRAMS मासिक रिपोर्ट संख्या 51 · जुलाई 2026',
    title: 'सरकारी प्रदर्शन और जन शिकायत डेटा — सरल, दृश्य और सत्यापनीय',
    subtitle:
      'सभी 90 केंद्रीय मंत्रालयों और विभागों की सत्यापित GRAI रैंकिंग (GRAI Rankings), 11 प्रदर्शन संकेतक (Indicators), 2026 के मासिक रुझान, 36 राज्यों के पंजीकरण और 4-वर्षीय नागरिक समस्याएं देखें।',
    cadencePrefix: 'आधिकारिक मासिक DARPG विमोचन · सक्रिय अवधि:',
    searchPlaceholder:
      'अंग्रेज़ी, हिंदी या हिंग्लिश में 90 मंत्रालय खोजें (जैसे: रेल, Railways, PF, बैंक, डाक)…',
    askAction: 'गाइड से पूछें',
    searchEmpty: 'कोई मेल खाता मंत्रालय नहीं मिला। Railways, बैंक, PF, डाक या आधार आज़माएं।',
    problemStripLabel: 'अपनी समस्या के अनुसार विभाग खोजें (Problem Tags):',
    problemStripHint: 'संबंधित मंत्रालय देखने के लिए किसी भी समस्या टैग पर टैप करें',
    guideToggle: 'नए हैं? 30 सेकंड में CPGRAMS, GRAI और 21-दिन नियम समझें',
    guideQ1: 'CPGRAMS क्या है?',
    guideA1:
      'भारत का केंद्रीकृत लोक शिकायत निवारण और निगरानी तंत्र (pgportal.gov.in), जहाँ कोई भी नागरिक केंद्रीय मंत्रालय या विभाग के विरुद्ध आधिकारिक शिकायत दर्ज कर सकता है।',
    guideQ2: 'GRAI स्कोर (0–1) क्या है?',
    guideA2:
      'DARPG का मासिक 0.000–1.000 सूचकांक (GRAI Score) जो दक्षता आयाम (Efficiency 45%), फीडबैक आयाम (Feedback 30%), विषय-क्षेत्र (Domain 15%) और संगठनात्मक प्रतिबद्धता (10%) को मापता है।',
    guideQ3: '21-दिन नियम (21-Day Mandate) क्या है?',
    guideA3:
      'DARPG 2024 दिशानिर्देशों के अनुसार शिकायतों का औसत निस्तारण 21 दिनों के भीतर होना चाहिए। 21 दिनों से अधिक समय लेने वाले मंत्रालयों को गति संकेतक में 0 अंक मिलते हैं।',
  },
  kpi: {
    received: 'प्राप्त शिकायतें (Grievances Received)',
    receivedSub: 'CSC के माध्यम से 9,475 शामिल',
    disposed: 'निस्तारित शिकायतें (Disposed)',
    disposedSub: 'लगातार 49वां माह > 1 लाख निस्तारण',
    pending: 'लंबित शिकायतें (Pending Grievances)',
    pendingSub: '~69% शिकायतें 21 दिनों से कम पुरानी',
    avgDays: 'औसत निस्तारण समय (Avg. Disposal Time)',
    avgDaysSub: 'निर्धारित सीमा: 21 दिन',
    newUsers: 'नए उपयोगकर्ता (New Users · जुलाई 2026)',
    newUsersSub: '2026 में सर्वाधिक · शीर्ष 3 राज्य: 38%',
  },
  filters: {
    toggleLabel: 'स्मार्ट फ़िल्टर व अवधि चयन (Smart Filters & Time Period)',
    periodLabel: 'रिपोर्ट अवधि (Reporting Period)',
    groupLabel: 'मंत्रालय समूह (Group)',
    groupAll: 'सभी 90 मंत्रालय (All 90)',
    groupA: 'समूह A (≥500 शिकायतें)',
    groupB: 'समूह B (<500 शिकायतें)',
    presetLabel: 'प्रदर्शन प्रीसेट (Performance Preset)',
    presetDefault: 'आधिकारिक रैंक क्रम (Official Rank)',
    presetTop10: 'शीर्ष 10 (Top 10 GRAI)',
    presetBottom10: 'अंतिम 10 (Bottom 10 GRAI)',
    presetHighestVolume: 'सर्वाधिक शिकायतें (Highest Volume)',
    presetLongestDisposal: 'सबसे लंबा निस्तारण समय (Longest Time)',
    presetOver21Pending: '21+ दिनों से लंबित (>21d Pending)',
    searchLabel: 'त्वरित खोज (English / हिंदी / Hinglish)',
    searchInputPlaceholder: 'लिखें: रेल, बैंक, pf, daak, UIDAI…',
    showingCount: 'दिखाए जा रहे हैं',
  },
  overview: {
    snapshotTitle: 'जुलाई 2026 राष्ट्रीय सारांश (National Snapshot)',
    exploreTitle: 'सत्यापित डेटा मॉड्यूल देखें (Explore Modules)',
    leaderboardCardTitle: '90 मंत्रालयों की रैंकिंग (Leaderboard)',
    leaderboardCardDesc: 'समूह A/B, प्रदर्शन प्रीसेट और समस्या टैग से फ़िल्टर करें व CSV डाउनलोड करें।',
    compareCardTitle: 'सीधी तुलना (Side-by-Side Compare)',
    compareCardDesc: 'किन्हीं भी दो मंत्रालयों की 4 आयामों और 11 संकेतकों पर तुलना करें।',
    trendsCardTitle: 'नागरिक समस्याएं व रुझान (Friction & Trends)',
    trendsCardDesc: 'जन–जुलाई 2026 चार्ट, 10 प्रमुख समस्या श्रेणियां (2022–2025) और केस स्टडी।',
    mapCardTitle: 'राज्य व भारत मानचित्र (States & India Map)',
    mapCardDesc: 'स्थानीय वेक्टर भारत मानचित्र और लाइव जुलाई 2026 राज्य पंजीकरण डेटा।',
    rtiCardTitle: 'RTI व जन निधि (RTI & Public Funds)',
    rtiCardDesc: 'CIC RTI खुलासे, MPLADS निधि ट्रैकर और सीधे सरकारी पोर्टल लिंक।',
    methodologyCardTitle: 'पद्धति व नोट्स (Methodology & Caveats)',
    methodologyCardDesc: 'सभी 11 GRAI सूत्र, 21-दिन नियम और जुलाई 2026 फीडबैक परिवर्तन।',
    spotlightTitle: 'शीर्ष प्रदर्शन बनाम सर्वाधिक शिकायत भार वाले मंत्रालय',
    topGroupA: 'समूह A शीर्ष 3 (≥500 शिकायतें)',
    topGroupB: 'समूह B शीर्ष 3 (<500 शिकायतें)',
    highVolumeTitle: 'सर्वाधिक शिकायत प्राप्त मंत्रालय (जुलाई 2026)',
    highVolumeNote:
      'इन 3 विभागों को मिलाकर जुलाई 2026 की कुल पोर्टल शिकायतों का 33% प्राप्त हुआ (मुख्य सारांश सकल आँकड़े)।',
  },
  leaderboard: {
    title: 'केंद्रीय मंत्रालय व विभाग रैंकिंग (Leaderboard)',
    subtitle:
      'सभी 90 मंत्रालयों के सत्यापित जुलाई 2026 GRAI स्कोर, औसत निस्तारण समय (Avg. Disposal Time), 21-दिन ATR दर और संचयी लंबित मामले।',
    colRank: 'GRAI रैंक',
    colMinistry: 'मंत्रालय / विभाग (Ministry)',
    colScore: 'GRAI स्कोर',
    colDelta: 'मासिक बदलाव (MoM)',
    colReceipts: 'जुलाई प्राप्तियाँ',
    colPending: 'संचयी लंबित*',
    colAvgDays: 'औसत दिन',
    colWithin21: '≤21 दिन ATR (%)',
    colAppeals: 'अपील (%)',
    under1000: '<1,000',
    footnote:
      '*संचयी लंबित (Cumulative Pending) अनुबंध 1.3 (जन–जुलाई 2026) पर आधारित है, जिसमें ≥1,000 लंबित मामलों वाले मंत्रालय सूचीबद्ध हैं।',
  },
  compare: {
    title: 'मंत्रालयों की सीधी तुलना (Side-by-Side Comparison)',
    subtitle:
      'किन्हीं भी दो केंद्रीय मंत्रालयों के आधिकारिक GRAI स्कोर, 4 भारित आयामों (Dimensions) और सभी 11 संकेतकों (Indicators) की तुलना करें।',
    firstLabel: 'पहला मंत्रालय / विभाग (First Ministry)',
    secondLabel: 'दूसरा मंत्रालय / विभाग (Second Ministry)',
    swap: 'अदला-बदली (Swap)',
    metricCol: 'आधिकारिक मानक (Metric)',
    dimensionSection: 'चार भारित GRAI आयाम (4 Dimensions)',
    indicatorSection: 'सभी 11 GRAI संकेतक (11 Indicators)',
    summarySection: 'मुख्य सारांश तुलना (Summary)',
    graiScore: 'आधिकारिक GRAI स्कोर (GRAI Score)',
    graiRank: 'आधिकारिक GRAI रैंक (GRAI Rank)',
    groupLabel: 'शिकायत भार समूह (Group)',
    julyReceipts: 'जुलाई 2026 प्राप्तियाँ (July Receipts)',
    avgDisposal: 'औसत निस्तारण समय (Avg. Disposal Time)',
    cumPending: 'संचयी लंबित शिकायतें (Cumulative Pending)',
    deltaCol: 'अंतर (A − B)',
  },
  detail: {
    backToLeaderboard: '← रैंकिंग पर वापस जाएं (Leaderboard)',
    officialScore: 'आधिकारिक GRAI स्कोर',
    officialRank: 'आधिकारिक GRAI रैंक',
    outOfOne: '1.000 में से',
    dimensionsTitle: 'चार GRAI आयाम (Four GRAI Dimensions · जुलाई 2026)',
    indicatorsTitle: 'सभी 11 GRAI संकेतक — विस्तृत विश्लेषण (11 Indicators)',
    colIndicator: 'संकेतक (Indicator)',
    colWeight: 'भार (Weight)',
    colActual: 'वास्तविक मान (Measured)',
    colScore: 'GRAI उप-स्कोर',
    annexureTitle: 'जन–जुलाई 2026 संचयी व प्रशासनिक संदर्भ (Governance Context)',
    cumReceipts: 'जन–जुलाई कुल प्राप्तियाँ (Cumulative Receipts)',
    cumDisposal: 'जन–जुलाई कुल निस्तारण (Cumulative Disposal)',
    cumPending: 'लंबित शिकायतें (Annexure 1.3)',
    pendingOver21: '21+ दिनों से लंबित (>21 Days)',
    appealPending: 'लंबित अपीलें (Appeals Pending)',
    reviewMeetings: 'जुलाई सचिव समीक्षा बैठकें (Review Meetings)',
    categorisationLive: 'नया वर्गीकरण लागू तिथि (Live Date)',
    recurringIssuesTitle: 'प्रमुख दोहराई जाने वाली नागरिक समस्याएं (2022–2025)',
    caveatNoFeedback:
      'जुलाई 2026 में शून्य ऑनलाइन फीडबैक प्राप्त — फीडबैक आयाम की गणना पूर्णतः दायर अपील प्रतिशत पर आधारित है।',
    caveatOver21:
      'औसत निस्तारण समय 21-दिन सीमा से अधिक — निस्तारण समय संकेतक में 0.00 अंक प्राप्त।',
    caveatNoAppeals: 'जुलाई 2026 में कोई अपील दर्ज नहीं हुई।',
  },
  trends: {
    title: 'नागरिक समस्याएं और 2026 राष्ट्रीय रुझान (Friction & Trends)',
    subtitle:
      'जन–जुलाई 2026 के मासिक आँकड़े, लंबित मामलों की अवधि, अपीलें, CSC शिकायतें, अध्याय 5 की 10 प्रमुख समस्याएं (1,44,334 मामले) और अध्याय 11 के सफल समाधान।',
    monthlyTitle: 'मासिक प्राप्त, निस्तारित व लंबित शिकायतें (जन–जुलाई 2026)',
    monthlyDesc: 'सभी केंद्रीय मंत्रालयों और विभागों का मासिक विवरण।',
    appealsTitle: 'मासिक अपील प्राप्ति, निस्तारण व लंबित स्थिति (Appeals Trend)',
    appealsDesc: 'अपीलीय समीक्षा कार्यभार और माह के अंत में लंबित अपीलें।',
    pendingSplitTitle: 'लंबित अवधि विभाजन — जुलाई 2026 (83,866 मामले)',
    under21Label: '21 दिनों से कम लंबित (69%)',
    over21Label: '21 दिनों से अधिक लंबित (31%)',
    top3ShareTitle: 'शीर्ष 3 उच्च-भार मंत्रालयों का हिस्सा (जुलाई 2026)',
    otherMinistriesLabel: 'अन्य 87 मंत्रालय (67%)',
    cscTitle: 'कॉमन सर्विस सेंटर (CSC) द्वारा दर्ज मासिक शिकायतें',
    stateUsersTitle: 'शीर्ष 12 राज्य व केंद्र शासित प्रदेश — नए पंजीकरण (जुलाई 2026)',
    frictionTitle: 'शीर्ष 10 दोहराई जाने वाली नागरिक समस्याएं (2022–2025)',
    frictionSubtitle:
      'अध्याय 5 में चार वर्षों की 1,44,334 शिकायतों और प्रति श्रेणी ~50 कार्रवाई रिपोर्ट (ATR) व फीडबैक का विश्लेषण किया गया है।',
    taxonomyCaveatTitle: 'महत्वपूर्ण 2025 श्रेणी पुनर्वर्गीकरण नोट (Taxonomy Note)',
    citizenFeedbackLabel: 'नागरिक फीडबैक प्रवृत्ति (Citizen Feedback):',
    annexuresTitle: 'जन–जुलाई 2026 संचयी अनुबंध (Cumulative Annexures)',
    tabOver21: '21+ दिन लंबित',
    tabHighTime: 'सबसे धीमा निस्तारण',
    tabLowTime: 'सबसे तेज़ निस्तारण',
    tabAppealPend: 'सर्वाधिक लंबित अपीलें',
    storiesTitle: 'प्रलेखित सफल समाधान केस स्टडी (Chapter 11 Case Studies)',
    storiesSubtitle: 'DARPG रिपोर्ट संख्या 51 में प्रकाशित वास्तविक नागरिक समाधान।',
    routingLabel: 'कार्रवाई मार्ग (Routing Path):',
    amountLabel: 'राशि / राहत (Relief):',
    turnaroundLabel: 'समाधान समय (Turnaround):',
    reviewsTitle: 'सचिव समीक्षा बैठकें (फरवरी 2025 – जुलाई 2026)',
    reviewsSummary: '398 संचयी बैठकें · 1,878 मामले निस्तारित · 63 नीतिगत मुद्दे चिन्हित · जुलाई 2026 में 17 बैठकें।',
  },
  map: {
    kicker: 'राज्य व केंद्र शासित प्रदेश · स्थानीय वेक्टर मानचित्र (Local TopoJSON)',
    title: 'भारत राज्य एवं केंद्र शासित प्रदेश जवाबदेही मानचित्र (India Map)',
    subtitle:
      'सभी 28 राज्यों और 8 केंद्र शासित प्रदेशों (जम्मू-कश्मीर और लद्दाख की पूर्ण सीमाओं सहित) का स्थानीय वेक्टर मानचित्र। जुलाई 2026 राज्य पंजीकरण डेटा लाइव उपलब्ध है।',
    metricNewUsers: 'नए उपयोगकर्ता (जुलाई 2026 · लाइव)',
    metricReceived: 'प्राप्त (सिंक लंबित)',
    metricDisposed: 'निस्तारित (सिंक लंबित)',
    metricPending: 'लंबित (सिंक लंबित)',
    liveBannerTitle: 'जुलाई 2026 राज्य पंजीकरण लाइव · पूर्ण शिकायत निस्तारण विभाजन: सिंक लंबित (Sync Pending)',
    liveBannerDesc:
      'DARPG रिपोर्ट संख्या 51 से सभी 36 राज्यों व केंद्र शासित प्रदेशों के सत्यापित जुलाई 2026 नए पंजीकरण (कुल 1,07,186) दिखाए जा रहे हैं। राज्य-स्तरीय प्राप्त/निस्तारित/लंबित आँकड़े सत्यापित CSV/JSON जुड़ते ही स्वतः सक्रिय होंगे।',
    syncPendingPillNote: 'पूर्ण शिकायत निस्तारण विभाजन: सिंक लंबित (Sync Pending)',
    quickJumpLabel: 'राज्य / UT चुनें (Jump to State)',
    quickJumpPlaceholder: 'सभी 36 राज्यों व केंद्र शासित प्रदेशों में से चुनें…',
    tapHint: 'स्कोरकार्ड देखने व PNG डाउनलोड करने के लिए किसी भी राज्य पर टैप करें',
    legendActive: 'सक्रिय परत (Active Layer):',
    legendScalePrefix: 'सत्यापित सीमा (Range):',
    drawerState: 'राज्य (State)',
    drawerUt: 'केंद्र शासित प्रदेश (UT)',
    drawerNewUsers: 'नए उपयोगकर्ता (जुलाई 2026)',
    drawerReceived: 'प्राप्त शिकायतें (Received)',
    drawerDisposed: 'निस्तारित शिकायतें (Disposed)',
    drawerPending: 'लंबित शिकायतें (Pending)',
    drawerDisposalRate: 'निस्तारण दर (Disposal Rate)',
    drawerSyncPending: 'सिंक लंबित (Sync Pending)',
    drawerGrievanceNote:
      'पूर्ण शिकायत निस्तारण विभाजन: सिंक लंबित (Sync Pending)। ऊपर दर्शाए गए जुलाई 2026 नए उपयोगकर्ता पंजीकरण सीधे DARPG रिपोर्ट संख्या 51 से सत्यापित हैं।',
    sourceNote:
      'स्थानीय TopoJSON सीमाएं (सभी 28 राज्य व 8 UT — जम्मू-कश्मीर व लद्दाख सहित) · सत्यापित स्रोत: DARPG रिपोर्ट संख्या 51 (जुलाई 2026)',
    topStatesTitle: 'जुलाई 2026 CPGRAMS नए उपयोगकर्ता पंजीकरण — शीर्ष राज्य व UT',
  },
  rti: {
    kicker: 'सार्वजनिक पारदर्शिता · CIC RTI खुलासे और MoSPI MPLADS निधि',
    title: 'RTI एवं जन निधि जवाबदेही (RTI & Public Funds)',
    subtitle:
      'केंद्रीय सूचना आयोग (CIC) के सत्यापित RTI खुलासों और MPLADS सांसद निधि उपयोग के आँकड़ों को स्वतः प्रदर्शित करने के लिए तैयार संरचित डैशबोर्ड।',
    awaitingBannerTitle: 'सत्यापित आधिकारिक डेटासेट की प्रतीक्षा (Awaiting Verified Dataset) — शून्य अनुमानित आँकड़े',
    awaitingBannerDesc:
      'यहाँ कोई भी काल्पनिक या अनुमानित RTI या MPLADS संख्या नहीं दिखाई जाती। सत्यापित CIC/MPLADS फ़ाइल data-inbox/ में जोड़ते ही यह डैशबोर्ड स्वतः अपडेट हो जाएगा।',
    tabCic: 'CIC RTI खुलासे (Disclosures)',
    tabMplads: 'MPLADS जन निधि (Public Funds)',
    cicTitle: 'केंद्रीय सूचना आयोग (CIC) — RTI सारांश',
    cicDesc:
      'प्राप्त RTI आवेदन, निस्तारण, धारा 8/9 अस्वीकृति दर (Rejection Rate), प्रथम अपील और CIC में लंबित द्वितीय अपीलों की निगरानी।',
    kpiRtiReceived: 'प्राप्त RTI आवेदन (Received)',
    kpiRtiDisposed: 'निस्तारित RTI (Disposed)',
    kpiRtiRejection: 'अस्वीकृति दर (Rejection %)',
    kpiRtiPending: 'लंबित द्वितीय अपीलें (2nd Appeals)',
    cicTableTitle: 'लोक प्राधिकरण — RTI निस्तारण व अस्वीकृति विवरण',
    cicColAuth: 'मंत्रालय / लोक प्राधिकरण (Authority)',
    cicColRec: 'प्राप्त',
    cicColDisp: 'निस्तारित',
    cicColRej: 'अस्वीकृत (%)',
    cicColApp: 'प्रथम अपील',
    mpladsTitle: 'MPLADS — सांसद स्थानीय क्षेत्र विकास योजना निधि',
    mpladsDesc:
      'निर्वाचन क्षेत्र निधि आवंटन (Allocated), जारी किस्तें (Released), व्यय (Expenditure) और उपयोग प्रतिशत की निगरानी।',
    kpiAllocated: 'आवंटित निधि (Allocated · ₹ करोड़)',
    kpiReleased: 'जारी निधि (Released · ₹ करोड़)',
    kpiExpenditure: 'रिपोर्ट किया गया व्यय (Expenditure · ₹ करोड़)',
    kpiUtilization: 'निधि उपयोग दर (Utilization %)',
    mpladsTableTitle: 'राज्य व UT MPLADS निधि उपयोग सारांश',
    mpladsColState: 'राज्य / केंद्र शासित प्रदेश',
    mpladsColAlloc: 'आवंटित (₹ करोड़)',
    mpladsColRel: 'जारी (₹ करोड़)',
    mpladsColExp: 'व्यय (₹ करोड़)',
    mpladsColUtil: 'उपयोग (%)',
    pipelineTitle: 'द्वैध-ट्रैक सत्यापित डेटा पाइपलाइन तैयार (Dual-Track Pipeline)',
    pipelineDesc:
      'यह मॉड्यूल /data/manifest.json से स्वतः जुड़ता है। सीधे RTI दायर करने या आधिकारिक सरकारी रिपोर्ट जांचने के लिए नीचे दिए गए आधिकारिक पोर्टल का उपयोग करें।',
  },
  methodology: {
    kicker: 'DARPG रिपोर्ट संख्या 51 · अध्याय 3.1 कार्यप्रणाली',
    title: 'GRAI गणना सूत्र एवं जुलाई 2026 आधिकारिक नोट्स (Methodology)',
    subtitle:
      'प्रत्येक GRAI स्कोर 4 आयामों और 11 संकेतकों का भारित योग है। नीचे रिपोर्ट संख्या 51 के सटीक आधिकारिक सूत्र और पद्धतिगत परिवर्तन दिए गए हैं।',
    caveatsTitle: 'जुलाई 2026 के महत्वपूर्ण पद्धतिगत नोट्स (Key Caveats)',
    caveatNormTitle: 'मिन-मैक्स मानकीकरण की समाप्ति (फरवरी 2026 से)',
    caveatNormDesc:
      'फरवरी 2026 से DARPG ने अधिकांश संकेतकों से मिन-मैक्स मानकीकरण (Normalization) हटा दिया है (केवल प्रति GRO शिकायत अनुपात पर लागू: न्यूनतम 0.48, अधिकतम 151.88)।',
    caveatFeedbackTitle: 'जुलाई 2026 ऑनलाइन-मात्र फीडबैक संक्रमण ("समाधान दीदी")',
    caveatFeedbackDesc:
      'नए बहुभाषी कॉल सेंटर ("समाधान दीदी") में संक्रमण के कारण जुलाई 2026 में केवल ऑनलाइन फीडबैक गिना गया। शून्य ऑनलाइन फीडबैक वाले मंत्रालयों का फीडबैक स्कोर पूर्णतः अपील प्रतिशत से निकाला गया।',
    caveat21Title: '21-दिन निस्तारण समय सीमा (21-Day Mandate)',
    caveat21Desc:
      'औसत निस्तारण समय 21 दिनों से अधिक होने पर मंत्रालय को समय संकेतक में स्वतः 0.00 अंक मिलते हैं।',
    formulaTitle: 'संपूर्ण 11-संकेतक GRAI भार मैट्रिक्स (Weight Matrix)',
    colDim: 'आयाम (Dimension)',
    colNo: 'क्र.',
    colIndicator: 'संकेतक (Indicator)',
    colPolarity: 'दिशा (Polarity)',
    colWeight: 'भार (Weight)',
    colFormula: 'आधिकारिक DARPG सूत्र (Formula)',
    positive: 'सकारात्मक (Positive)',
    negative: 'नकारात्मक (Negative)',
  },
  actionHub: {
    title: 'प्रत्यक्ष आधिकारिक नागरिक कार्रवाई केंद्र (Direct Official Action)',
    subtitle: 'बिना खोजे सीधे भारत सरकार के आधिकारिक पोर्टल पर जाएं।',
    cpgramsTitle: 'जन शिकायत दर्ज करें (CPGRAMS)',
    cpgramsNote: 'CPGRAMS पोर्टल (pgportal.gov.in) पर सीधे शिकायत दर्ज या ट्रैक करें (आधिकारिक सरकारी पोर्टल)',
    rtiOnlineTitle: 'ऑनलाइन RTI आवेदन दर्ज करें (RTI Online)',
    rtiOnlineNote: 'केंद्र सरकार के विभागों से सूचना के अधिकार (rtionline.gov.in) के तहत जानकारी मांगें',
    cicTitle: 'RTI अपील व निर्णय ट्रैक करें (CIC)',
    cicNote: 'केंद्रीय सूचना आयोग (cic.gov.in) पर द्वितीय अपील और वार्षिक रिपोर्ट जांचें',
    darpgTitle: 'आधिकारिक DARPG मासिक रिपोर्ट अभिलेख',
    darpgNote: 'darpg.gov.in से मूल CPGRAMS मासिक PDF रिपोर्ट सीधे डाउनलोड करें',
    mpladsTitle: 'MPLADS जन निधि ट्रैक करें (MoSPI)',
    mpladsNote: 'mplads.mospi.gov.in पर सांसद क्षेत्र निधि आवंटन और कार्य प्रगति देखें',
    ministryPortalLabel: 'आधिकारिक मंत्रालय पोर्टल (Official Portal) ↗',
  },
  guide: {
    fabLabel: 'डेटा गाइड पूछें',
    title: 'डेटा गाइड से पूछें (Ask Data Guide)',
    subtitle: 'तुरंत स्थानीय सत्यापित JSON इंजन (EN / हिंदी / Hinglish)',
    badgeLocal: 'स्थानीय · सत्यापित JSON',
    badgeAi: 'AI सत्यापित JSON',
    welcome:
      'अंग्रेज़ी, हिंदी या हिंग्लिश में पूछें — जैसे: "Top 5 ministries", "Railways ka score kya hai", "Posts vs Banking compare karo", या "मेरा PF अटक गया है कहां शिकायत करूं?"',
    placeholder: 'EN, हिंदी या Hinglish में पूछें…',
    send: 'पूछें',
    prompts: [
      'Top 5 ministries',
      'Railways ka score kya hai',
      'Posts vs Railways compare karo',
      'Mera PF atak gaya hai',
      'July 2026 total pending',
    ],
  },
};

export const TRANSLATIONS: Record<LangCode, TranslationDictionary> = {
  en: EN,
  hi: HI,
};

export function getDict(lang: LangCode): TranslationDictionary {
  return TRANSLATIONS[lang];
}
