import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const STATIC_DIR = path.join(__dirname, 'static');
const DIST_DIR = path.join(__dirname, 'dist');

const SOURCE_CITATION = 'Source: DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51)';
const SITE_NAME = 'Public Accountability Hub';
const SITE_URL = 'https://public-accountability-hub.netlify.app';
const DISCLAIMER = 'Independent public-interest data project. Not affiliated with or endorsed by the Government of India. Data sourced from public DARPG monthly reports.';
const LOGO_SVG_PATH = 'M93.8 73.9C93.0 76.2 91.8 78.4 90.4 80.4C89.0 82.3 87.3 84.0 85.4 85.4C83.3 86.9 81.0 88.2 78.6 89.1C76.3 90.0 73.7 90.5 71.2 90.8C69.0 91.1 66.8 91.1 64.6 90.9C61.7 90.7 58.7 90.6 56.0 89.5C52.1 88.1 49.2 83.9 45.1 83.6C42.1 83.4 40.2 87.1 37.5 88.2C34.9 89.3 32.2 89.9 29.4 90.2C26.3 90.5 23.0 90.7 19.9 90.2C16.6 89.5 13.4 88.2 10.4 86.6C8.9 85.8 7.7 84.4 6.7 82.9C5.6 81.0 4.7 78.9 4.3 76.8C3.8 74.7 3.9 72.5 4.1 70.4C4.3 68.8 4.8 67.3 5.6 65.8C6.5 64.1 7.6 62.4 9.0 61.1C10.6 59.5 12.4 58.3 14.4 57.3C16.1 56.3 18.0 55.6 19.9 55.1C22.9 54.3 27.1 53.8 29.1 53.4C29.0 51.1 28.4 46.4 28.6 43.0C28.7 40.7 29.3 38.4 30.2 36.3C31.2 33.9 32.5 31.5 34.4 29.6C36.4 27.6 38.8 26.0 41.4 24.9C43.6 23.9 46.1 23.5 48.5 23.5C51.2 23.4 54.1 23.6 56.7 24.4C59.0 25.1 61.2 26.3 63.0 27.9C64.7 29.5 66.1 31.5 66.9 33.6C67.7 36.0 67.9 38.5 67.5 41.0C67.1 43.4 66.1 45.7 64.6 47.7C63.0 49.6 61.0 51.2 58.8 52.3C55.5 53.9 50.6 54.9 48.2 55.7C49.2 57.4 50.9 61.1 52.5 63.6C55.1 67.6 57.8 71.5 60.9 75.2C61.1 75.5 61.7 75.3 62.1 75.1C63.0 74.6 63.8 73.9 64.4 73.1C65.6 71.3 66.8 69.5 67.6 67.6C68.0 66.3 68.0 64.8 67.9 63.5C67.6 60.9 66.2 58.4 66.3 55.7C66.3 53.8 67.2 52.0 68.2 50.5C69.0 49.4 70.4 48.7 71.7 48.3C72.8 47.9 74.2 47.9 75.4 48.2C76.4 48.4 77.4 49.0 78.2 49.7C79.0 50.5 79.8 51.5 80.0 52.6C80.6 55.0 81.0 57.5 80.7 60.0C80.4 62.4 79.5 64.8 78.2 66.9C76.8 69.3 74.9 71.4 72.8 73.2C70.2 75.4 66.1 77.3 64.2 78.5C64.4 78.8 64.7 79.4 65.1 79.7C66.6 80.8 68.3 81.8 70.0 82.5C71.2 83.0 72.4 83.2 73.7 83.2C75.4 83.2 77.1 83.1 78.7 82.6C80.4 82.1 82.0 81.3 83.4 80.4C84.5 79.5 85.6 78.5 86.4 77.3C87.4 75.9 88.2 74.4 88.8 72.8C89.5 71.3 89.9 69.8 90.2 68.2C90.6 65.9 90.9 63.6 90.8 61.3C90.5 56.8 90.1 52.3 88.9 48.0C88.0 44.3 86.5 40.8 84.6 37.6C82.5 33.9 80.0 30.4 76.9 27.5C73.6 24.3 69.7 21.6 65.7 19.2C62.9 17.6 59.9 16.4 56.8 15.5C53.5 14.5 50.2 13.8 46.8 13.7C42.3 13.4 37.8 13.6 33.3 14.3C30.9 14.7 28.5 15.6 26.2 16.7C24.3 17.7 22.4 18.9 21.0 20.6C19.7 22.2 19.1 24.3 18.6 26.3C18.2 27.7 18.3 29.3 18.6 30.7C19.4 33.8 21.1 36.6 21.7 39.7C22.0 41.3 21.7 43.1 21.2 44.6C20.7 45.9 19.9 47.1 18.7 47.8C17.3 48.7 15.5 49.2 13.8 49.4C12.6 49.5 11.3 49.2 10.2 48.7C9.2 48.3 8.3 47.4 7.5 46.6C6.8 46.0 6.3 45.2 5.9 44.3C5.3 42.8 4.8 41.2 4.6 39.6C4.4 37.8 4.5 35.9 4.7 34.1C4.9 32.3 5.2 30.5 5.9 28.9C7.3 25.8 9.0 22.8 11.0 20.1C12.0 18.7 13.4 17.6 14.8 16.6C17.2 15.0 19.7 13.3 22.4 12.4C27.4 10.8 32.5 9.7 37.7 9.1C41.0 8.6 44.3 8.8 47.7 9.2C51.2 9.5 54.8 10.1 58.3 11.0C60.9 11.7 63.4 12.7 65.9 13.8C68.4 15.0 71.0 16.1 73.2 17.8C77.1 20.9 80.9 24.3 84.3 27.9C86.1 29.9 87.5 32.3 88.9 34.6C90.3 36.9 91.5 39.3 92.5 41.9C93.6 44.8 94.4 47.9 95.1 50.9C95.6 53.1 95.8 55.2 95.9 57.4C96.1 60.1 96.2 62.9 95.8 65.6C95.5 68.4 94.8 71.2 93.8 73.9Z M46.8 51.6C47.6 50.7 49.8 49.3 50.7 47.7C52.0 45.2 52.7 42.4 52.9 39.6C53.2 36.6 52.6 33.6 52.1 30.7C51.9 29.8 51.4 29.0 50.8 28.5C50.3 28.0 49.6 27.6 49.0 27.8C47.7 28.2 46.4 29.0 45.7 30.1C44.6 31.8 44.1 33.8 43.9 35.7C43.7 39.0 43.9 42.4 44.5 45.6C44.9 47.7 46.3 50.3 46.8 51.6Z M29.1 57.7C27.8 58.5 26.5 59.5 25.6 60.7C24.7 61.8 24.1 63.1 23.7 64.5C23.2 66.7 23.0 69.0 23.1 71.3C23.2 72.9 23.5 74.5 24.1 76.0C24.7 77.4 25.5 78.9 26.6 80.0C27.8 81.1 29.4 82.1 31.0 82.5C32.7 83.0 34.6 82.9 36.4 82.7C37.4 82.6 38.4 82.3 39.3 81.8C40.2 81.2 41.2 80.1 41.7 79.6C40.3 77.5 37.2 73.3 35.4 69.9C33.4 66.1 32.3 61.8 30.4 58.0C30.2 57.6 29.5 57.5 29.1 57.7Z';

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, relPath), 'utf8'));
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relDistPath, content) {
  const full = path.join(DIST_DIR, relDistPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content, 'utf8');
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtIN(n) {
  if (n === null || n === undefined || Number.isNaN(n)) return 'Data not published / N/A';
  return Number(n).toLocaleString('en-IN');
}

function fmtScore(n) {
  return Number(n).toFixed(3);
}

function renderTermTip(term) {
  return `<span class="term-help-wrap"><button type="button" class="term-help-btn" data-term="${esc(term)}" aria-label="What is ${esc(term)}?">?</button></span>`;
}

const SHORT_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL_MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function toShortMonthLabel(ym) {
  const [yr, mo] = String(ym).split('-').map(Number);
  if (!yr || !mo || mo < 1 || mo > 12) return ym;
  return `${SHORT_MONTH_NAMES[mo - 1]}-${String(yr).slice(-2)}`;
}

function toFullMonthName(ym) {
  const [, mo] = String(ym).split('-').map(Number);
  return mo >= 1 && mo <= 12 ? FULL_MONTH_NAMES[mo - 1] : ym;
}

// 1. Auto-Discover & Load All Split-JSON Datasets (data/central/, data/states/, data/rti/)
const institutions = readJson('institutions.json');
const centralDir = path.join(DATA_DIR, 'central');
const monthFiles = fs.readdirSync(centralDir)
  .filter((f) => /^\d{4}-\d{2}\.json$/.test(f))
  .sort((a, b) => a.localeCompare(b));

if (monthFiles.length === 0) {
  throw new Error('No YYYY-MM.json monthly report files found in data/central/');
}

const loadedMonths = monthFiles
  .map((f) => readJson(path.join('central', f)))
  .sort((a, b) => a.month.localeCompare(b.month));

const monthData = loadedMonths[loadedMonths.length - 1]; // Latest chronological official release
const ACTIVE_SOURCE_CITATION = monthData.source ? `Source: ${monthData.source}` : SOURCE_CITATION;

function groupPeriodsByYear(periods) {
  const grouped = {};
  for (const p of periods) {
    const yr = String(p.year || String(p.month || p.period || '').slice(0, 4) || 'Other');
    if (!grouped[yr]) grouped[yr] = [];
    grouped[yr].push(p);
  }
  return Object.fromEntries(
    Object.keys(grouped).sort((a, b) => b.localeCompare(a)).map((yr) => [yr, grouped[yr]])
  );
}

function discoverSplitPeriods(subDir, urlPrefix) {
  const dirPath = path.join(DATA_DIR, subDir);
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath)
    .filter((f) => /^\d{4}(-\d{2}|-Q[1-4])?\.json$/.test(f))
    .sort((a, b) => b.localeCompare(a));
  return files.map((f, idx) => {
    const doc = readJson(path.join(subDir, f));
    const key = doc.month || doc.period || f.replace(/\.json$/, '');
    return {
      period: key,
      year: Number(String(key).slice(0, 4)) || null,
      label: doc.reportLabel || doc.label || key,
      source: doc.source || '',
      file: `${urlPrefix}/${f}`,
      isLatest: idx === 0
    };
  });
}

const statePeriods = discoverSplitPeriods('states', '/data/states');
const rtiPeriods = discoverSplitPeriods('rti', '/data/rti');

const baseSeriesData = readJson('series.json');
const categoriesData = readJson('categories.json');
const enDict = readJson('i18n/en.json');

// Auto-expand national trend series from every loaded monthly JSON in chronological order
function buildAutoExpandedSeries(baseSeries, monthsChrono) {
  const merged = JSON.parse(JSON.stringify(baseSeries));
  const upsertByMonth = (arr, item) => {
    const idx = arr.findIndex((r) => r.month === item.month);
    if (idx >= 0) arr[idx] = { ...arr[idx], ...item };
    else arr.push(item);
  };

  for (const mFile of monthsChrono) {
    const shortLabel = toShortMonthLabel(mFile.month);
    const nat = mFile.national || {};
    if (nat.received !== undefined && nat.disposed !== undefined && nat.pending !== undefined) {
      upsertByMonth(merged.monthlyGrievances, {
        month: shortLabel,
        received: nat.received,
        disposal: nat.disposed,
        pendency: nat.pending
      });
    }
    if (nat.appealsReceived !== undefined && nat.appealsDisposed !== undefined && nat.appealsPending !== undefined) {
      upsertByMonth(merged.monthlyAppeals, {
        month: shortLabel,
        receipts: nat.appealsReceived,
        disposal: nat.appealsDisposed,
        pending: nat.appealsPending
      });
    }
    if (nat.newUsers !== undefined) {
      upsertByMonth(merged.monthlyNewUsers, {
        month: shortLabel,
        label: toFullMonthName(mFile.month),
        users: nat.newUsers
      });
    }
    if (nat.cscReceipts !== undefined) {
      upsertByMonth(merged.monthlyCscGrievances, {
        month: shortLabel,
        count: nat.cscReceipts
      });
    }
  }
  return merged;
}

const seriesData = buildAutoExpandedSeries(baseSeriesData, loadedMonths);
const trendStartLabel = seriesData.monthlyGrievances[0]?.month || 'Jan-26';
const trendEndLabel = seriesData.monthlyGrievances[seriesData.monthlyGrievances.length - 1]?.month || 'Jul-26';
const trendRangeText = `${trendStartLabel.replace('-26', '')} – ${trendEndLabel.replace('-26', '')} ${monthData.month.slice(0, 4)}`;

const monthsManifest = [...loadedMonths].reverse().map((mFile, idx) => ({
  month: mFile.month,
  year: Number(mFile.month.slice(0, 4)),
  shortLabel: toShortMonthLabel(mFile.month),
  label: mFile.label,
  reportNumber: mFile.reportNumber || null,
  displayLabel: mFile.reportNumber ? `${mFile.label} (Report No. ${mFile.reportNumber})` : mFile.label,
  source: mFile.source ? `Source: ${mFile.source}` : SOURCE_CITATION,
  period: mFile.period || mFile.label,
  file: `/data/central/${mFile.month}.json`,
  compiledPath: `/data/compiled-${mFile.month}.json`,
  isLatest: idx === 0
}));

const centralYears = groupPeriodsByYear(monthsManifest);
const statesYears = groupPeriodsByYear(statePeriods);
const rtiYears = groupPeriodsByYear(rtiPeriods);

const siteManifest = {
  schemaVersion: '2.0',
  site: SITE_NAME,
  generatedAt: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
  modules: {
    central: {
      id: 'central',
      label: 'Central Ministries',
      status: 'live',
      latestPeriod: monthData.month,
      latestLabel: monthData.label,
      latestFile: `/data/central/${monthData.month}.json`,
      compiledLatest: `/data/compiled-${monthData.month}.json`,
      years: centralYears,
      periods: monthsManifest
    },
    states: {
      id: 'states',
      label: 'States & India Map',
      status: statePeriods.length ? 'live' : 'awaiting_data',
      latestPeriod: statePeriods.length ? statePeriods[0].period : null,
      latestLabel: statePeriods.length ? statePeriods[0].label : 'Awaiting DARPG State Report Data',
      activeFile: statePeriods.length ? statePeriods[0].file : '/data/states/placeholder.json',
      topoFile: '/data/india-states.topo.json',
      years: statesYears,
      periods: statePeriods
    },
    rti: {
      id: 'rti',
      label: 'RTI & Public Funds',
      status: rtiPeriods.length ? 'live' : 'awaiting_verified_dataset',
      latestPeriod: rtiPeriods.length ? rtiPeriods[0].period : null,
      latestLabel: rtiPeriods.length ? rtiPeriods[0].label : 'Auto-Sync Pipeline Ready — Awaiting Verified Dataset',
      activeFile: rtiPeriods.length ? rtiPeriods[0].file : '/data/rti/placeholder.json',
      years: rtiYears,
      periods: rtiPeriods
    }
  }
};

function validateData() {
  if (institutions.length !== 90) {
    throw new Error(`Expected 90 institutions, got ${institutions.length}`);
  }
  for (const mFile of loadedMonths) {
    const ranksA = new Set();
    const ranksB = new Set();
    for (const inst of institutions) {
      const m = mFile.ministries[inst.slug];
      if (!m) throw new Error(`Missing ${mFile.label} metrics for ${inst.slug}`);
      const sum = m.dimensions.efficiency + m.dimensions.feedback + m.dimensions.domain + m.dimensions.orgCommitment;
      if (Math.abs(sum - m.graiScore) > 0.0025) {
        throw new Error(`Dimension sum mismatch for ${inst.slug} (${mFile.month}): sum=${sum.toFixed(3)} vs score=${m.graiScore}`);
      }
      if (m.group === 'A') ranksA.add(m.graiRank);
      else ranksB.add(m.graiRank);
    }
    const countA = Object.values(mFile.ministries).filter((x) => x.group === 'A').length;
    const countB = Object.values(mFile.ministries).filter((x) => x.group === 'B').length;
    if (ranksA.size !== countA || ranksB.size !== countB) {
      throw new Error(`Duplicate or missing GRAI ranks in ${mFile.month}: A=${ranksA.size}/${countA}, B=${ranksB.size}/${countB}`);
    }
  }
  if (categoriesData.categories.length !== 10) {
    throw new Error(`Expected 10 Chapter 5 categories, got ${categoriesData.categories.length}`);
  }
  const catTotal = categoriesData.categories.reduce((acc, c) => acc + c.total, 0);
  if (catTotal !== categoriesData.totalFourYearGrievances) {
    throw new Error(`Chapter 5 category total mismatch: ${catTotal} vs ${categoriesData.totalFourYearGrievances}`);
  }
  console.log(`✓ Verified ${loadedMonths.length} monthly report(s) [${loadedMonths.map((m) => m.month).join(', ')}], 90 Ministries, auto-expanded trend series (${trendStartLabel}..${trendEndLabel}), and 10 Chapter 5 categories (${fmtIN(catTotal)} grievances).`);
}

validateData();

// 2. Join Jan–Jul 2026 Annexures, Review Meetings, Categorisation & Multi-Month History onto each Ministry
const pending1000Map = Object.fromEntries(seriesData.annexures.pendingOver1000.map((r) => [r.slug, r]));
const pending21Map = Object.fromEntries(seriesData.annexures.pendingOver21Days.map((r) => [r.slug, r]));
const highTimeMap = Object.fromEntries(seriesData.annexures.highAvgClosingTime.map((r) => [r.slug, r]));
const lowTimeMap = Object.fromEntries(seriesData.annexures.lowAvgClosingTime.map((r) => [r.slug, r]));
const appealPendMap = Object.fromEntries(seriesData.annexures.maxAppealPendency.map((r) => [r.slug, r]));
const appealLowTimeMap = Object.fromEntries(seriesData.annexures.lowestAppealClosingTime.map((r) => [r.slug, r]));
const appealMaxPctMap = Object.fromEntries(seriesData.annexures.maxAppealPercentage.map((r) => [r.slug, r]));
const reviewMap = Object.fromEntries(seriesData.secretaryReviewMeetings.julyBreakdown.map((r) => [r.slug, r]));
const catLiveMap = Object.fromEntries(seriesData.categorisationRollout.liveMinistries.map((r) => [r.slug, r.liveDate]));
const chapter5ByMinistry = {};
for (const c of categoriesData.categories) {
  if (!chapter5ByMinistry[c.ministrySlug]) chapter5ByMinistry[c.ministrySlug] = [];
  chapter5ByMinistry[c.ministrySlug].push(c);
}

// Build chronological per-ministry history across all loaded data/months/*.json files
const ministryHistoryBySlug = {};
for (const inst of institutions) {
  ministryHistoryBySlug[inst.slug] = loadedMonths
    .filter((mFile) => mFile.ministries[inst.slug])
    .map((mFile) => {
      const rec = mFile.ministries[inst.slug];
      return {
        month: mFile.month,
        shortLabel: toShortMonthLabel(mFile.month),
        label: mFile.label,
        reportNumber: mFile.reportNumber || null,
        group: rec.group,
        graiRank: rec.graiRank,
        graiScore: rec.graiScore,
        receipts: rec.raw.receipts,
        avgDisposalDays: rec.indicators.avgDisposalDays,
        atrWithin21dPct: rec.indicators.atrWithin21dPct
      };
    });
}

function compileMinistriesForMonth(mFile) {
  return institutions.map((inst) => {
    const m = mFile.ministries[inst.slug];
    const p1000 = pending1000Map[inst.slug] || null;
    const p21 = pending21Map[inst.slug] || null;
    const hiT = highTimeMap[inst.slug] || null;
    const loT = lowTimeMap[inst.slug] || null;
    const apP = appealPendMap[inst.slug] || null;
    const apL = appealLowTimeMap[inst.slug] || null;
    const apM = appealMaxPctMap[inst.slug] || null;
    const rev = reviewMap[inst.slug] || null;
    const catLive = catLiveMap[inst.slug] || null;

    return {
      ...inst,
      ...m,
      annexure: {
        cumReceipts: p1000 ? p1000.receipts : null,
        cumDisposal: p1000 ? p1000.disposal : null,
        cumPending: p1000 ? p1000.pending : null,
        cumPendingRank: p1000 ? p1000.rank : null,
        over21Days: p21 ? p21.over21Days : null,
        over21DaysRank: p21 ? p21.rank : null,
        cumAvgClosingDays: hiT ? hiT.avgDays : (loT ? loT.avgDays : null),
        cumAvgClosingNote: hiT ? `Top 10 High Avg Closing Time (Rank #${hiT.rank})` : (loT ? `Top 10 Low Avg Closing Time (Rank #${loT.rank})` : null),
        appealPending: apP ? apP.pending : null,
        appealPendingRank: apP ? apP.rank : null,
        appealAvgClosingDays: apL ? apL.avgDays : null,
        appealMaxPct: apM ? apM.pctAppeals : null,
        julyReviewMeetings: rev ? rev.meetings : 0,
        julyReviewChair: rev ? rev.chairedBy : null,
        newCategorisationLiveDate: catLive
      },
      recurringCategories: chapter5ByMinistry[inst.slug] || [],
      history: ministryHistoryBySlug[inst.slug] || []
    };
  });
}

const compiledByMonth = Object.fromEntries(
  loadedMonths.map((mFile) => [mFile.month, compileMinistriesForMonth(mFile)])
);
const compiledMinistries = compiledByMonth[monthData.month];
const bySlug = Object.fromEntries(compiledMinistries.map((m) => [m.slug, m]));
const groupATop3 = compiledMinistries.filter((m) => m.group === 'A').sort((a, b) => a.graiRank - b.graiRank).slice(0, 3);
const groupBTop3 = compiledMinistries.filter((m) => m.group === 'B').sort((a, b) => a.graiRank - b.graiRank).slice(0, 3);

function renderMonthSelector(contextId) {
  const optionsHtml = Object.entries(centralYears).map(([yr, items]) => `
    <optgroup label="${esc(yr)}">
      ${items.map((item) => `<option value="${esc(item.month)}"${item.isLatest ? ' selected' : ''}>${esc(item.displayLabel)}</option>`).join('')}
    </optgroup>
  `).join('');
  const noteText = loadedMonths.length === 1
    ? 'Archive / More Months Coming Soon'
    : `${loadedMonths.length} Official Reports Loaded`;
  const noteI18n = loadedMonths.length === 1 ? ' data-i18n="cadence.archiveNote"' : '';

  return `
    <div class="month-selector-wrap" aria-label="Select DARPG Monthly Report">
      <span class="month-selector-icon" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      </span>
      <select class="month-select" data-month-select data-month-context="${esc(contextId)}" aria-label="Choose official DARPG report month">
        ${optionsHtml}
        <option value="" disabled>Archive (Jan–Jun 2026) &amp; Upcoming (Aug 2026+) — Coming Soon</option>
      </select>
      <span class="month-archive-note"${noteI18n}>${esc(noteText)}</span>
    </div>
  `;
}

// Verified Canonical Official Portal Directory (.gov.in / .nic.in only; safe IGOD fallback)
const OFFICIAL_PORTALS = {
  'department-of-posts': { url: 'https://www.indiapost.gov.in', label: 'Department of Posts (India Post)' },
  'ministry-of-railways': { url: 'https://indianrailways.gov.in', label: 'Ministry of Railways' },
  'department-of-financial-services-banking-division': { url: 'https://financialservices.gov.in', label: 'Department of Financial Services' },
  'department-of-financial-services-insurance-division': { url: 'https://financialservices.gov.in', label: 'Department of Financial Services' },
  'department-of-financial-services-pension-reforms': { url: 'https://financialservices.gov.in', label: 'Department of Financial Services' },
  'ministry-of-labour-and-employment': { url: 'https://labour.gov.in', label: 'Ministry of Labour & Employment' },
  'unique-identification-authority-of-india': { url: 'https://uidai.gov.in', label: 'UIDAI (Aadhaar Portal)' },
  'central-board-of-direct-taxes': { url: 'https://incometaxindia.gov.in', label: 'Income Tax Department (CBDT)' },
  'central-board-of-indirect-taxes-and-customs': { url: 'https://cbic.gov.in', label: 'CBIC (Indirect Taxes & Customs)' },
  'department-of-telecommunications': { url: 'https://dot.gov.in', label: 'Department of Telecommunications' },
  'ministry-of-home-affairs': { url: 'https://mha.gov.in', label: 'Ministry of Home Affairs' },
  'ministry-of-civil-aviation': { url: 'https://civilaviation.gov.in', label: 'Ministry of Civil Aviation' },
  'department-of-food-and-public-distribution': { url: 'https://dfpd.gov.in', label: 'Dept. of Food & Public Distribution' },
  'department-of-health-and-family-welfare': { url: 'https://mohfw.gov.in', label: 'Ministry of Health & Family Welfare' },
  'ministry-of-road-transport-and-highways': { url: 'https://morth.nic.in', label: 'Ministry of Road Transport & Highways' },
  'ministry-of-power': { url: 'https://powermin.gov.in', label: 'Ministry of Power' },
  'niti-aayog': { url: 'https://niti.gov.in', label: 'NITI Aayog' },
  'ministry-of-corporate-affairs': { url: 'https://mca.gov.in', label: 'Ministry of Corporate Affairs' },
  'ministry-of-external-affairs': { url: 'https://mea.gov.in', label: 'Ministry of External Affairs' },
  'ministry-of-electronics-and-information-technology': { url: 'https://meity.gov.in', label: 'MeitY' },
  'ministry-of-housing-and-urban-affairs': { url: 'https://mohua.gov.in', label: 'Ministry of Housing & Urban Affairs' },
  'ministry-of-micro-small-and-medium-enterprises': { url: 'https://msme.gov.in', label: 'Ministry of MSME' },
  'department-of-higher-education': { url: 'https://education.gov.in', label: 'Ministry of Education' },
  'department-of-school-education-and-literacy': { url: 'https://education.gov.in', label: 'Ministry of Education' },
  'department-of-personnel-and-training': { url: 'https://dopt.gov.in', label: 'Department of Personnel & Training' },
  'staff-selection-commission': { url: 'https://ssc.gov.in', label: 'Staff Selection Commission' },
  'office-of-the-comptroller-and-auditor-general-of-india': { url: 'https://cag.gov.in', label: 'CAG of India' },
  'department-of-defence-research-and-development': { url: 'https://drdo.gov.in', label: 'DRDO' },
  'department-of-space': { url: 'https://isro.gov.in', label: 'Department of Space (ISRO)' },
  'ministry-of-new-and-renewable-energy': { url: 'https://mnre.gov.in', label: 'Ministry of New & Renewable Energy' },
  'ministry-of-coal': { url: 'https://coal.gov.in', label: 'Ministry of Coal' },
  'ministry-of-steel': { url: 'https://steel.gov.in', label: 'Ministry of Steel' },
  'ministry-of-mines': { url: 'https://mines.gov.in', label: 'Ministry of Mines' },
  'ministry-of-petroleum-and-natural-gas': { url: 'https://mopng.gov.in', label: 'Ministry of Petroleum & Natural Gas' },
  'ministry-of-tribal-affairs': { url: 'https://tribal.gov.in', label: 'Ministry of Tribal Affairs' },
  'ministry-of-textiles': { url: 'https://texmin.nic.in', label: 'Ministry of Textiles' },
  'ministry-of-tourism': { url: 'https://tourism.gov.in', label: 'Ministry of Tourism' },
  'ministry-of-women-and-child-development': { url: 'https://wcd.nic.in', label: 'Ministry of Women & Child Development' },
  'department-of-rural-development': { url: 'https://rural.nic.in', label: 'Department of Rural Development' },
  'department-of-consumer-affairs': { url: 'https://consumeraffairs.nic.in', label: 'Department of Consumer Affairs' },
  'department-of-commerce': { url: 'https://commerce.gov.in', label: 'Department of Commerce' },
  'department-for-promotion-of-industry-and-internal-trade': { url: 'https://dpiit.gov.in', label: 'DPIIT' },
  'department-of-justice': { url: 'https://doj.gov.in', label: 'Department of Justice' },
  'ministry-of-ayush': { url: 'https://ayush.gov.in', label: 'Ministry of Ayush' },
  'ministry-of-development-of-north-eastern-region': { url: 'https://mdoner.gov.in', label: 'Ministry of DoNER' },
  'ministry-of-statistics-and-programme-implementation': { url: 'https://mospi.gov.in', label: 'MoSPI' },
  'ministry-of-information-and-broadcasting': { url: 'https://mib.gov.in', label: 'Ministry of Information & Broadcasting' },
  'ministry-of-environment-forest-and-climate-change': { url: 'https://moef.gov.in', label: 'MoEFCC' },
  'ministry-of-panchayati-raj': { url: 'https://panchayat.gov.in', label: 'Ministry of Panchayati Raj' },
  'ministry-of-cooperation': { url: 'https://cooperation.gov.in', label: 'Ministry of Cooperation' },
  'department-of-social-justice-and-empowerment': { url: 'https://socialjustice.gov.in', label: 'Dept. of Social Justice & Empowerment' },
  'ministry-of-minority-affairs': { url: 'https://minorityaffairs.gov.in', label: 'Ministry of Minority Affairs' },
  'ministry-of-culture': { url: 'https://indiaculture.gov.in', label: 'Ministry of Culture' },
  'ministry-of-earth-sciences': { url: 'https://moes.gov.in', label: 'Ministry of Earth Sciences' },
  'department-of-science-and-technology': { url: 'https://dst.gov.in', label: 'Department of Science & Technology' },
  'department-of-bio-technology': { url: 'https://dbtindia.gov.in', label: 'Department of Biotechnology' },
  'department-of-atomic-energy': { url: 'https://dae.gov.in', label: 'Department of Atomic Energy' },
  'department-of-defence': { url: 'https://mod.gov.in', label: 'Ministry of Defence' },
  'department-of-official-language': { url: 'https://rajbhasha.gov.in', label: 'Department of Official Language' },
  'ministry-of-parliamentary-affairs': { url: 'https://mpa.gov.in', label: 'Ministry of Parliamentary Affairs' },
  'ministry-of-heavy-industries': { url: 'https://heavyindustries.gov.in', label: 'Ministry of Heavy Industries' },
  'ministry-of-food-processing-industries': { url: 'https://mofpi.gov.in', label: 'Ministry of Food Processing Industries' },
  'ministry-of-skill-development-and-entrepreneurship': { url: 'https://msde.gov.in', label: 'Ministry of Skill Development' },
  'department-of-investment-and-public-asset-management': { url: 'https://dipam.gov.in', label: 'DIPAM' },
  'department-of-expenditure': { url: 'https://doe.gov.in', label: 'Department of Expenditure' },
  'department-of-revenue': { url: 'https://dor.gov.in', label: 'Department of Revenue' },
  'department-of-economic-affairs-acc-division': { url: 'https://dea.gov.in', label: 'Department of Economic Affairs' },
  'department-of-land-resources': { url: 'https://dolr.gov.in', label: 'Department of Land Resources' },
  'department-of-agriculture-and-farmers-welfare': { url: 'https://agriwelfare.gov.in', label: 'Dept. of Agriculture & Farmers Welfare' },
  'department-of-animal-husbandry-dairying': { url: 'https://dahd.nic.in', label: 'Dept. of Animal Husbandry & Dairying' },
  'department-of-fisheries': { url: 'https://dof.gov.in', label: 'Department of Fisheries' },
  'department-of-health-research': { url: 'https://dhr.gov.in', label: 'Department of Health Research' },
  'department-of-public-enterprises': { url: 'https://dpe.gov.in', label: 'Department of Public Enterprises' },
  'department-of-legal-affairs': { url: 'https://legalaffairs.gov.in', label: 'Department of Legal Affairs' },
  'legislative-department': { url: 'https://legislative.gov.in', label: 'Legislative Department' },
  'department-of-scientific-and-industrial-research': { url: 'https://dsir.gov.in', label: 'DSIR' },
  'department-of-pharmaceuticals': { url: 'https://pharmaceuticals.gov.in', label: 'Department of Pharmaceuticals' },
  'department-of-chemicals-and-petrochemicals': { url: 'https://chemicals.gov.in', label: 'Dept. of Chemicals & Petrochemicals' },
  'department-of-fertilizers': { url: 'https://fert.nic.in', label: 'Department of Fertilizers' },
  'department-of-sports': { url: 'https://yas.nic.in', label: 'Ministry of Youth Affairs & Sports' },
  'department-of-youth-affairs': { url: 'https://yas.nic.in', label: 'Ministry of Youth Affairs & Sports' },
  'ministry-of-shipping': { url: 'https://shipmin.gov.in', label: 'Ministry of Ports, Shipping & Waterways' },
  'ministry-of-drinking-water-and-sanitation': { url: 'https://jalshakti-ddws.gov.in', label: 'Dept. of Drinking Water & Sanitation' },
  'ministry-of-water-resources-river-development-and-ganga-rejuvenation': { url: 'https://jalshakti-dowr.gov.in', label: 'Dept. of Water Resources (Jal Shakti)' },
  'department-of-ex-servicemen-welfare': { url: 'https://desw.gov.in', label: 'Dept. of Ex-Servicemen Welfare' },
  'department-of-defence-production': { url: 'https://ddpmod.gov.in', label: 'Department of Defence Production' }
};

function getOfficialPortal(slug) {
  return OFFICIAL_PORTALS[slug] || {
    url: 'https://igod.gov.in',
    label: 'Official Government Directory (IGOD)'
  };
}

// 3. Layout Shell Helper
function renderShell({ title, description, activeNav, bodyHtml, includeChartJs = false, includeIndiaMapJs = false, includeRtiJs = false, canonicalPath = '/', accent = 'orange' }) {
  const fullTitle = title === SITE_NAME ? `${SITE_NAME} — DARPG CPGRAMS ${monthData.label}` : `${title} · ${SITE_NAME}`;
  const activeModule = activeNav === 'india-map' ? 'states' : (activeNav === 'rti-funds' ? 'rti' : 'central');

  const navItems = [
    { id: 'home', href: '/', label: 'Overview', i18n: 'nav.home' },
    { id: 'leaderboard', href: '/leaderboard/', label: 'Leaderboard', i18n: 'nav.leaderboard' },
    { id: 'compare', href: '/compare/', label: 'Compare', i18n: 'nav.compare' },
    { id: 'trends', href: '/trends/', label: 'Friction & Trends', i18n: 'nav.trends' },
    { id: 'methodology', href: '/methodology/', label: 'Methodology', i18n: 'nav.methodology' },
    { id: 'future', href: '/future/', label: 'Future Modules', i18n: 'nav.future' }
  ];

  const mobileNavItems = [
    { id: 'home', href: '/', label: 'Overview', i18n: 'nav.home' },
    { id: 'leaderboard', href: '/leaderboard/', label: 'Leaderboard', i18n: 'nav.leaderboard' },
    { id: 'compare', href: '/compare/', label: 'Compare', i18n: 'nav.compare' },
    { id: 'trends', href: '/trends/', label: 'Friction & Trends', i18n: 'nav.trends' },
    { id: 'india-map', href: '/india-map/', label: 'States & India Map', i18n: 'nav.indiaMap' },
    { id: 'rti-funds', href: '/rti-funds/', label: 'RTI & Public Funds', i18n: 'nav.rtiFunds' },
    { id: 'methodology', href: '/methodology/', label: 'Methodology', i18n: 'nav.methodology' },
    { id: 'future', href: '/future/', label: 'Future Modules', i18n: 'nav.future' }
  ];

  const desktopLinks = navItems.map((item) =>
    `<a href="${item.href}" class="${activeNav === item.id ? 'active' : ''}" data-i18n="${item.i18n}">${item.label}</a>`
  ).join('');

  const mobileLinks = mobileNavItems.map((item) =>
    `<a href="${item.href}" class="${activeNav === item.id ? 'active' : ''}" data-i18n="${item.i18n}">${item.label}</a>`
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google-site-verification" content="ktSzks1HymHdFCnF9GVnLK0xmaMKnyvLZ0QTAnZO7iE" />
  <meta name="theme-color" content="#09090B" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/styles.css" />
  ${includeChartJs ? '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js" defer></script>' : ''}
  <script src="/assets/js/ai-config.js" defer></script>
  <script src="/assets/js/app.js" defer></script>
  ${includeIndiaMapJs ? '<script src="/assets/js/india-map.js" defer></script>' : ''}
  ${includeRtiJs ? '<script src="/assets/js/rti-funds.js" defer></script>' : ''}
</head>
<body data-section-accent="${esc(accent)}">
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand-wordmark" aria-label="${SITE_NAME}">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 100 100" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" fill-rule="evenodd" d="${LOGO_SVG_PATH}"/>
          </svg>
        </span>
        <span data-i18n="siteName">${SITE_NAME}</span>
      </a>
      <nav class="desktop-nav" aria-label="Primary Navigation">
        ${desktopLinks}
      </nav>
      <div class="header-actions">
        <div class="lang-toggle" role="group" aria-label="Language switcher">
          <button type="button" class="lang-btn active" data-lang-btn="en" aria-pressed="true">EN</button>
          <button type="button" class="lang-btn" data-lang-btn="hi" aria-pressed="false">हिंदी</button>
        </div>
        <button id="mobile-menu-btn" class="mobile-menu-btn" type="button" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobile-drawer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
    <nav class="module-switcher-bar" aria-label="Data Modules">
      <div class="container module-switcher-inner">
        <a href="/" class="module-tab${activeModule === 'central' ? ' active' : ''}" data-module-tab="central"${activeModule === 'central' ? ' aria-current="page"' : ''}>
          <span class="module-dot dot-orange" aria-hidden="true"></span>
          <span data-i18n="modules.central">Central Ministries</span>
          <span class="module-badge is-live" data-i18n="modules.badgeLive">Live</span>
        </a>
        <a href="/india-map/" class="module-tab${activeModule === 'states' ? ' active' : ''}" data-module-tab="states"${activeModule === 'states' ? ' aria-current="page"' : ''}>
          <span class="module-dot dot-cyan" aria-hidden="true"></span>
          <span data-i18n="modules.statesMap">States &amp; India Map</span>
          <span class="module-badge${statePeriods.length ? ' is-live' : ''}" data-i18n="${statePeriods.length ? 'modules.badgeLive' : 'modules.badgeReady'}">${statePeriods.length ? 'Live' : 'Ready'}</span>
        </a>
        <a href="/rti-funds/" class="module-tab${activeModule === 'rti' ? ' active' : ''}" data-module-tab="rti"${activeModule === 'rti' ? ' aria-current="page"' : ''}>
          <span class="module-dot dot-emerald" aria-hidden="true"></span>
          <span data-i18n="modules.rtiFunds">RTI &amp; Public Funds</span>
          <span class="module-badge${rtiPeriods.length ? ' is-live' : ''}" data-i18n="${rtiPeriods.length ? 'modules.badgeLive' : 'modules.badgeReady'}">${rtiPeriods.length ? 'Live' : 'Ready'}</span>
        </a>
      </div>
    </nav>
    <div id="mobile-drawer" class="mobile-drawer">
      <nav aria-label="Mobile Navigation">${mobileLinks}</nav>
    </div>
  </header>

  <main>
    <div class="container">
      ${bodyHtml}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p class="footer-disclaimer" data-i18n="disclaimer">${DISCLAIMER}</p>
      <div class="footer-links">
        <a href="/methodology/" data-i18n="nav.methodology">Methodology</a>
        <a href="/about/" data-i18n="nav.about">About</a>
        <a href="/privacy/" data-i18n="nav.privacy">Privacy</a>
        <a href="/corrections/" data-i18n="nav.corrections">Corrections</a>
        <a href="/contact/" data-i18n="nav.contact">Contact</a>
        <span>·</span>
        <span data-i18n="sourceLine">${SOURCE_CITATION}</span>
      </div>
    </div>
  </footer>

  <!-- Floating Two-Tier AI Assistant Bubble -->
  <button id="guide-fab" class="guide-fab" type="button" aria-expanded="false" aria-controls="guide-drawer">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
    <span data-i18n="guide.buttonLabel">Ask Data Guide</span>
  </button>

  <aside id="guide-drawer" class="guide-drawer" role="dialog" aria-label="Ask Data Guide">
    <div class="guide-header">
      <div>
        <h2 class="guide-title" data-i18n="guide.title">Ask Data Guide</h2>
        <p class="guide-sub" data-i18n="guide.subtitle">Tier 1 Instant Local JSON · Tier 2 Gemini Reasoning Hook</p>
      </div>
      <button id="guide-close" class="guide-close" type="button" aria-label="Close Data Guide">&times;</button>
    </div>
    <div class="guide-prompts">
      <button type="button" class="guide-prompt-btn" data-guide-prompt="Show Railways pendency" data-i18n="guidePrompts.p1">Show Railways pendency</button>
      <button type="button" class="guide-prompt-btn" data-guide-prompt="Compare Posts vs Banking" data-i18n="guidePrompts.p2">Compare Posts vs Banking</button>
      <button type="button" class="guide-prompt-btn" data-guide-prompt="Open Friction" data-i18n="guidePrompts.p3">Open Friction</button>
      <button type="button" class="guide-prompt-btn" data-guide-prompt="Why did feedback scores change in July 2026?" data-i18n="guidePrompts.p4">Why did July feedback change?</button>
    </div>
    <div id="guide-messages" class="guide-messages">
      <div class="guide-msg bot">
        <div class="guide-tier-row"><span class="tier-badge local" data-i18n="guidePrompts.badgeLocal">Instant Local</span><span class="tone-muted" data-i18n="guidePrompts.badgeSub">Verified July 2026 JSON</span></div>
        <span data-i18n="guide.welcome">Ask for any ministry metric, side-by-side comparison, or say 'Open Friction' or 'Show Railways pendency' for verified numbers and 1-click navigation.</span>
        <div class="guide-cite" data-i18n="sourceLine">${SOURCE_CITATION}</div>
      </div>
    </div>
    <form id="guide-form" class="guide-form">
      <input id="guide-input" class="guide-input" type="text" placeholder="Ask or navigate (e.g., Show Railways pendency, Open Friction)..." data-i18n-placeholder="guide.placeholder" autocomplete="off" />
      <button type="submit" class="btn btn-primary" style="min-height:40px;padding:0 14px;" data-i18n="guide.send">Ask</button>
    </form>
  </aside>
</body>
</html>`;
}

// 4. Page Builders

function buildHomePage() {
  const n = monthData.national;
  const topA = groupATop3[0];
  const topB = groupBTop3[0];
  const topCat = categoriesData.categories[0];
  const postsM = bySlug['department-of-posts'];
  const railwaysM = bySlug['ministry-of-railways'];

  const problemChips = [
    {
      id: 'bank-upi',
      i18n: 'problemStrip.bankUpi',
      label: 'Bank / UPI',
      slug: 'department-of-financial-services-banking-division',
      desc: 'Banking Division (DFS) handles failed UPI/ATM transactions, bank account freezes, loan delays & NBFC complaints.'
    },
    {
      id: 'pf-salary',
      i18n: 'problemStrip.pfSalary',
      label: 'PF / Salary',
      slug: 'ministry-of-labour-and-employment',
      desc: 'Ministry of Labour & Employment handles EPFO Provident Fund claims, KYC mismatches, pension & withheld salary complaints.'
    },
    {
      id: 'train-railway',
      i18n: 'problemStrip.trainRailway',
      label: 'Train / Railway',
      slug: 'ministry-of-railways',
      desc: 'Ministry of Railways handles train stoppages, ticket refunds, cleanliness, station amenities & railway employee pensions.'
    },
    {
      id: 'flight-refund',
      i18n: 'problemStrip.flightRefund',
      label: 'Flight Refund',
      slug: 'ministry-of-civil-aviation',
      desc: 'Ministry of Civil Aviation & DGCA handle airline cancellation refunds, flight delays, baggage & passenger rights.'
    },
    {
      id: 'ration-card',
      i18n: 'problemStrip.rationCard',
      label: 'Ration Card',
      slug: 'department-of-food-and-public-distribution',
      desc: 'Department of Food & Public Distribution handles PDS ration card member updates, e-KYC & food grain delivery.'
    },
    {
      id: 'income-tax',
      i18n: 'problemStrip.incomeTax',
      label: 'Income Tax',
      slug: 'central-board-of-direct-taxes',
      desc: 'Central Board of Direct Taxes (CBDT) handles ITR processing delays, tax refunds, TDS credit mismatches & PAN issues.'
    },
    {
      id: 'post-ippb',
      i18n: 'problemStrip.postIppb',
      label: 'Post / IPPB',
      slug: 'department-of-posts',
      desc: 'Department of Posts handles India Post Payments Bank (IPPB) account freezes, savings schemes & parcel delivery.'
    },
    {
      id: 'aadhaar',
      i18n: 'problemStrip.aadhaar',
      label: 'Aadhaar',
      slug: 'unique-identification-authority-of-india',
      desc: 'UIDAI handles Aadhaar demographic/biometric updates, enrolment rejections & authentication failures.'
    }
  ];

  const hubCards = [
    {
      href: '/leaderboard/',
      accent: 'orange',
      title: 'Ministries Leaderboard',
      titleI18n: 'hub.leaderboardTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M5 6H4a2 2 0 0 0 0 4h3"/><path d="M19 6h1a2 2 0 0 1 0 4h-3"/></svg>',
      previewLine: `90 Ministries · Top: ${topA.shortCode === 'DoP' ? 'Posts' : topA.shortCode} (${fmtScore(topA.graiScore)})`,
      previewSub: `Group B #1: DoNER (${fmtScore(topB.graiScore)}) · 44 Group A & 46 Group B`,
      bubbleItems: [
        'Group A (≥500) & Group B (<500) official July 2026 GRAI ranks',
        '90 individual Ministry Report Cards with 11 weighted indicators',
        '1-click CSV export, copyable citations & 1200×675 PNG Share Cards'
      ]
    },
    {
      href: '/compare/',
      accent: 'cyan',
      title: 'Side-by-Side Compare',
      titleI18n: 'hub.compareTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M21 3l-7 7"/><path d="M3 3l7 7"/><path d="M16 21h5v-5"/><path d="M8 21H3v-5"/><path d="M21 21l-7-7"/><path d="M3 21l7-7"/></svg>',
      previewLine: 'Any 2 of 90 Ministries · Bar & Radar',
      previewSub: `Benchmark Posts (${fmtScore(postsM.graiScore)}) vs Railways (${fmtScore(railwaysM.graiScore)}) or any pair`,
      bubbleItems: [
        'Side-by-side 4-dimension normalized Bar & Radar charts',
        '18-row indicator matrix: speed, ATR ≤21d, appeals & GRO workload',
        'Instant swap button, branded PNG chart export & shareable URLs'
      ]
    },
    {
      href: '/trends/#recurring-issues',
      accent: 'amber',
      title: 'Citizen Friction (2022–2025)',
      titleI18n: 'hub.frictionTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      previewLine: `10 Top Issues · ${fmtIN(categoriesData.totalFourYearGrievances)} cases`,
      previewSub: `#1 ${topCat.plainTitle} (${fmtIN(topCat.total)}) · 4-yr ATR root causes`,
      bubbleItems: [
        'Chapter 5 analysis of 10 recurring grievance bottlenecks (2022–2025)',
        'Yearly counts, ATR findings & 1-click Copy Key Facts for creators',
        'Includes official 2025 taxonomy re-categorisation caveat'
      ]
    },
    {
      href: '/trends/',
      accent: 'emerald',
      title: '2026 Trends, Appeals & States',
      titleI18n: 'hub.trendsTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
      previewLine: `Jan–Jul Charts · ${fmtIN(n.newUsers)} New Users`,
      previewSub: `Appeals (${n.appealsAvgClosingDays}d avg) · 36 States/UTs · CSC & Annexures`,
      bubbleItems: [
        'Jan–Jul 2026 monthly Received, Disposed & Pendency chart (PNG export)',
        'Appeals, CSC filings & searchable 36-State registration table',
        'Pending >21d Annexures, Secretary reviews & Chapter 11 stories'
      ]
    },
    {
      href: '/methodology/',
      accent: 'violet',
      title: 'Methodology & Caveats',
      titleI18n: 'hub.methodologyTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>',
      previewLine: '4 Dimensions · 11 Official Formulas',
      previewSub: '21-day mandate · July online-only feedback transition note',
      bubbleItems: [
        'Complete 11-indicator scoring weights & exact DARPG formulas',
        'Samadhan Didi July call-centre transition & zero-feedback rules',
        'Feb 2026 normalization removal & >21-day zero-score notes'
      ]
    },
    {
      href: '/future/',
      accent: 'violet',
      title: 'Upcoming Modules',
      titleI18n: 'hub.futureTitle',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
      previewLine: '4 Planned Civic Datasets · Coming Soon',
      previewSub: 'Courts (NJDG) · Parliament · RTI · Flagship Schemes',
      bubbleItems: [
        'Courts & Judicial Pendency via National Judicial Data Grid',
        'Parliament legislative tracking & CIC RTI annual disclosures',
        'Flagship public schemes MIS & monthly CPGRAMS archive cadence'
      ]
    }
  ];

  const body = `
    <section class="hero hero-command section-first">
      <p class="hero-kicker" data-i18n="hero.kicker">${esc(enDict.hero.kicker)}</p>
      <h1 class="hero-title" data-i18n="hero.title">${esc(enDict.hero.title)}</h1>
      <p class="hero-subtitle" data-i18n="hero.subtitle">${esc(enDict.hero.subtitle)}</p>

      <form id="universal-search-form" class="search-wrap" role="search">
        <div class="search-bar-row">
          <div class="search-input-shell">
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="hero-search" class="search-input" type="search" placeholder="Search 90 ministries or ask a question (e.g., Railways pendency, Compare Posts vs Banking)..." data-i18n-placeholder="hub.searchPlaceholder" autocomplete="off" aria-label="Search 90 Central Ministries or ask a question" />
          </div>
          <button type="submit" class="search-ask-btn" data-i18n="hub.askButton">Ask</button>
        </div>
        <div id="hero-search-results" class="search-results" role="listbox"></div>
      </form>

      <div class="problem-strip" aria-label="Find by your problem">
        <div class="problem-head">
          <span class="problem-label" data-i18n="problemStrip.label">Find by your problem:</span>
          <span id="problem-hint" class="problem-hint" data-i18n="problemStrip.defaultHint">Tap any everyday issue to jump to the department that handles it</span>
        </div>
        <div class="problem-chips">
          ${problemChips.map((chip) => `
            <a href="/ministry/${esc(chip.slug)}/?problem=${esc(chip.id)}" class="problem-chip" data-canonical-slug="${esc(chip.slug)}" data-canonical-id="${esc(chip.id)}" data-canonical-name="${esc(chip.label)}" data-problem-desc="${esc(chip.desc)}" data-i18n="${esc(chip.i18n)}">${esc(chip.label)}</a>
          `).join('')}
        </div>
      </div>

      <div class="cadence-tag" aria-label="Data update cadence">
        <span class="cadence-dot" aria-hidden="true"></span>
        <span><span data-i18n="cadence.prefix">Update Cadence: Monthly Official DARPG Release · Latest Loaded:</span> <strong data-i18n="cadence.latestMonth">${esc(monthData.label)}</strong></span>
      </div>

      <div class="stat-strip" aria-label="${esc(monthData.label)} National Summary">
        <div class="stat-cell">
          <div class="stat-label" data-i18n="kpi.received">Grievances Received</div>
          <div class="stat-val tone-orange">${fmtIN(n.received)}</div>
          <div class="stat-sub" data-i18n="kpiSub.received">Includes ${fmtIN(n.cscReceipts)} via CSCs</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label" data-i18n="kpi.disposed">Grievances Disposed</div>
          <div class="stat-val tone-good">${fmtIN(n.disposed)}</div>
          <div class="stat-sub" data-i18n="kpiSub.disposed">Disposals &lt; Received · 49th mo &gt;1L</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label"><span data-i18n="kpi.pending">Total Pending</span>${renderTermTip('Pendency')}</div>
          <div class="stat-val tone-warn">${fmtIN(n.pending)}</div>
          <div class="stat-sub" data-i18n="kpiSub.pending">~${n.pendingUnder21DaysPct}% pending &lt; 21 days</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label" data-i18n="kpi.avgTime">Avg. Redressal Time</div>
          <div class="stat-val">${n.avgRedressalDays} <span style="font-size:0.9rem;font-weight:500;" data-i18n="kpi.daysUnit">Days</span></div>
          <div class="stat-sub" data-i18n="kpiSub.avgTime">Mandated ceiling: 21 days</div>
        </div>
      </div>

      <details class="simple-guide">
        <summary class="simple-guide-summary">
          <span data-i18n="simpleGuide.toggle">New here? Understand CPGRAMS &amp; GRAI in 30 seconds</span>
          <span class="simple-guide-caret" aria-hidden="true">▾</span>
        </summary>
        <div class="simple-guide-grid">
          <div class="simple-guide-item">
            <h3 data-i18n="simpleGuide.grievanceTitle">What is a Grievance (CPGRAMS)?</h3>
            <p data-i18n="simpleGuide.grievanceDesc">An official complaint filed by any Indian citizen on pgportal.gov.in against a Central Ministry or Department when a public service is delayed, denied, or mishandled.</p>
          </div>
          <div class="simple-guide-item">
            <h3 data-i18n="simpleGuide.graiTitle">What is a GRAI Score (0 to 1)?</h3>
            <p data-i18n="simpleGuide.graiDesc">A monthly score from 0.000 to 1.000 published by DARPG that rates how quickly and effectively a ministry resolves complaints across 4 weighted pillars (Efficiency, Feedback, Domain, Commitment).</p>
          </div>
          <div class="simple-guide-item">
            <h3 data-i18n="simpleGuide.rule21Title">What is the 21-Day Rule?</h3>
            <p data-i18n="simpleGuide.rule21Desc">Under DARPG's 2024 Guidelines, ministries are mandated to resolve citizen complaints within 21 days on average. Departments taking longer than 21 days receive 0 points on speed.</p>
          </div>
        </div>
      </details>

      <div class="source-note">
        <span data-i18n="sourceLine">${SOURCE_CITATION}</span>
        <span>New Users Added: <strong>${fmtIN(n.newUsers)}</strong> (Highest in 2026 · UP 17,819, WB 12,982, MH 10,156)</span>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title" data-i18n="hub.sectionTitle">Explore Verified Datasets</h2>
          <p class="section-desc" data-i18n="hub.sectionHint">Hover or hold any card to inspect contents · Tap to open</p>
        </div>
      </div>

      <div class="hub-grid">
        ${hubCards.map((c) => `
          <div class="hub-card-wrap" data-accent="${c.accent}">
            <a href="${c.href}" class="hub-card" data-accent="${c.accent}">
              <div>
                <div class="hub-card-top">
                  <div class="hub-icon-box" aria-hidden="true">${c.icon}</div>
                  <span class="hub-arrow" aria-hidden="true">→</span>
                </div>
                <h3 class="hub-title" data-i18n="${c.titleI18n}">${esc(c.title)}</h3>
                <p class="hub-preview-line">${esc(c.previewLine)}</p>
                <p class="hub-preview-sub">${esc(c.previewSub)}</p>
              </div>
            </a>
            <div class="hub-bubble" role="tooltip">
              <p class="hub-bubble-head" data-i18n="actions.containsLabel">Contains:</p>
              <ul class="hub-bubble-list">
                ${c.bubbleItems.map((item) => `<li>· ${esc(item)}</li>`).join('')}
              </ul>
              <a href="${c.href}" class="hub-bubble-action" data-i18n="actions.openSection">Open section →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;

  return renderShell({
    title: SITE_NAME,
    description: 'Official DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51) performance rankings, 11 GRAI indicators, 2026 trends, and 4-year citizen friction analysis across 90 Central Ministries.',
    activeNav: 'home',
    bodyHtml: body,
    includeChartJs: false,
    canonicalPath: '/',
    accent: 'orange'
  });
}

function buildLeaderboardPage() {
  const n = monthData.national;
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <span class="meta-line"><a href="/compare/" data-i18n="nav.compare">Compare</a></span>
    </div>
    <section class="section-first">
      <div class="page-head-row">
        <div>
          <div class="meta-line"><span class="tone-orange" id="lb-month-badge">${esc(monthData.label)}${monthData.reportNumber ? ` (Report No. ${monthData.reportNumber})` : ''}</span><span class="meta-sep">·</span><span>90 Central Ministries &amp; Departments</span></div>
          <h1 class="section-title" style="margin-top:6px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="leaderboard.title">Ministries &amp; Departments Leaderboard</h1>
        </div>
        ${renderMonthSelector('leaderboard')}
      </div>
      <p class="section-desc" data-i18n="leaderboard.subtitle">${esc(enDict.leaderboard.subtitle)}</p>
    </section>

    <section class="section" style="margin-top:22px;">
      <div class="grid-3">
        <div class="card">
          <div class="meta-line"><span class="tone-orange">Group A Top 3</span><span class="meta-sep">·</span><span>44 Ministries (≥500)</span></div>
          <ol class="rank-list">
            ${groupATop3.map((m) => `
              <li class="rank-row">
                <span class="rank-num">#${m.graiRank}</span>
                <a class="rank-name" href="/ministry/${esc(m.slug)}/">${esc(m.name)}</a>
                <span class="rank-val tone-good">${fmtScore(m.graiScore)}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <div class="card">
          <div class="meta-line"><span class="tone-orange">Group B Top 3</span><span class="meta-sep">·</span><span>46 Ministries (&lt;500)</span></div>
          <ol class="rank-list">
            ${groupBTop3.map((m) => `
              <li class="rank-row">
                <span class="rank-num">#${m.graiRank}</span>
                <a class="rank-name" href="/ministry/${esc(m.slug)}/">${esc(m.name)}</a>
                <span class="rank-val tone-good">${fmtScore(m.graiScore)}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <div class="card">
          <div class="meta-line"><span class="tone-warn">Highest Volume (33%)</span><span class="meta-sep">·</span><span>July Portal Receipts</span></div>
          <ol class="rank-list">
            ${n.highestVolumeSpotlight.map((s, idx) => `
              <li class="rank-row">
                <span class="rank-num">#${idx + 1}</span>
                <a class="rank-name" href="/ministry/${esc(s.slug)}/">${esc(s.name)}</a>
                <span class="rank-val">${fmtIN(s.portalGrievances)}</span>
              </li>
            `).join('')}
          </ol>
        </div>
      </div>
    </section>

    <section class="section" style="margin-top:24px;">
      <div class="table-toolbar">
        <div class="segmented" role="tablist" aria-label="Filter by Ministry Group">
          <button type="button" class="seg-btn active" data-lb-group="A" data-i18n="leaderboard.groupA">Group A (44 Ministries, ≥500)</button>
          <button type="button" class="seg-btn" data-lb-group="B" data-i18n="leaderboard.groupB">Group B (46 Ministries, &lt;500)</button>
          <button type="button" class="seg-btn" data-lb-group="ALL" data-i18n="leaderboard.all90">All 90 Ministries</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input id="lb-filter" class="text-input" style="width:240px;height:40px;" type="search" placeholder="Filter ministries by name or code..." data-i18n-placeholder="leaderboard.filterPlaceholder" aria-label="Filter ministries" />
          <button id="lb-download-csv" type="button" class="btn btn-secondary" data-i18n="leaderboard.downloadCsv">Download CSV</button>
          <button id="lb-copy-citation" type="button" class="btn btn-secondary" data-i18n="leaderboard.copyCitation">Copy Citation</button>
        </div>
      </div>

      <div class="meta-line" style="margin-bottom:10px;">
        <span id="lb-count">Showing 44 of 44 ministries</span>
        <span class="meta-sep">·</span>
        <span>Click any column header to sort · Click any ministry to open its Report Card</span>
      </div>

      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th class="sticky-col sortable" data-sort="name"><span data-i18n="leaderboard.colMinistry">Ministry / Department</span><span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable sort-active" data-sort="graiRank"><span data-i18n="leaderboard.colRank">Official GRAI Rank</span>${renderTermTip('GRAI')}<span class="sort-ind"> ↑</span></th>
              <th class="num-col sortable" data-sort="graiScore"><span data-i18n="leaderboard.colScore">Official GRAI Score</span><span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable" data-sort="receipts"><span data-i18n="leaderboard.colReceipts">July Receipts</span><span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable" data-sort="cumPending"><span data-i18n="leaderboard.colPending">Cumulative Pending (Jan–Jul)*</span>${renderTermTip('Pendency')}<span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable" data-sort="avgDisposalDays"><span data-i18n="leaderboard.colAvgDays">Avg Closing Days</span><span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable" data-sort="atrWithin21dPct"><span data-i18n="leaderboard.colWithin21">% Resolved w/ ATR (≤21d)</span>${renderTermTip('ATR')}<span class="sort-ind"> ↕</span></th>
              <th class="num-col sortable" data-sort="appealsFiledPct"><span data-i18n="leaderboard.colAppeals">% Appeals Filed</span>${renderTermTip('Appeals')}<span class="sort-ind"> ↕</span></th>
            </tr>
          </thead>
          <tbody id="lb-tbody"></tbody>
        </table>
      </div>

      <div class="source-note" style="margin-top:14px;">
        <span data-i18n="sourceLine">${SOURCE_CITATION}</span>
        <span>*Cumulative Pending lists exact figures published in Annexure 1.3 (21 ministries with &gt;1,000 pending cases Jan–Jul 2026). Avg Closing Days marked with * exceed 21 days and received a 0 score on that indicator.</span>
      </div>
    </section>
  `;

  return renderShell({
    title: 'Ministries Leaderboard',
    description: 'Sortable, exportable leaderboard of all 90 Central Ministries and Departments ranked in the DARPG CPGRAMS July 2026 GRAI Report.',
    activeNav: 'leaderboard',
    bodyHtml: body,
    canonicalPath: '/leaderboard/',
    accent: 'orange'
  });
}

function buildMinistryDetailPage(m) {
  const dims = [
    { name: 'Efficiency', weight: '45%', score: m.dimensions.efficiency, max: 0.45, desc: 'Resolution within 21-day timeline, appeal redressal within 30 days, corruption category resolution, average disposal time, and GRO backlog control.' },
    { name: 'Feedback', weight: '30%', score: m.dimensions.feedback, max: 0.30, desc: 'Lower share of appeals filed and higher share of "Satisfied" citizen feedback (July 2026 used online-only feedback).' },
    { name: 'Domain', weight: '15%', score: m.dimensions.domain, max: 0.15, desc: 'Resolution of "Urgent" complaints and adequacy of grievance categorisation (lower share filed under "Others").' },
    { name: 'Organisational Commitment', weight: '10%', score: m.dimensions.orgCommitment, max: 0.10, desc: 'Grievance load per mapped GRO (normalized) and share of Active GROs (>5 logins).' }
  ];

  const indicatorTone = (val, goodMin, warnMin, invert = false) => {
    if (val === null || val === undefined) return { cls: 'tone-muted', text: 'Not applicable' };
    if (!invert) {
      if (val >= goodMin) return { cls: 'tone-good', text: 'Strong' };
      if (val >= warnMin) return { cls: 'tone-warn', text: 'Moderate' };
      return { cls: 'tone-alert', text: 'Needs attention' };
    } else {
      if (val <= goodMin) return { cls: 'tone-good', text: 'Strong' };
      if (val <= warnMin) return { cls: 'tone-warn', text: 'Moderate' };
      return { cls: 'tone-alert', text: 'Elevated' };
    }
  };

  const indicators = [
    {
      dim: 'Efficiency · Weight 20.25% of GRAI',
      name: '1. Grievances Resolved with ATRs within 21 Days',
      display: `${m.indicators.atrWithin21dPct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.atrWithin21d.toFixed(2)}`,
      tone: indicatorTone(m.indicators.atrWithin21dPct, 60, 35),
      explain: `${fmtIN(m.raw.resolvedWithAtrWithinTimeline)} resolved with ATR within timeline out of ${fmtIN(m.raw.broughtForward + m.raw.receipts)} total workload (${fmtIN(m.raw.broughtForward)} brought forward + ${fmtIN(m.raw.receipts)} receipts).`
    },
    {
      dim: 'Efficiency · Weight 6.75% of GRAI',
      name: '2. Appeals Redressed within 30 Days',
      display: m.notes.noAppeals ? 'Data not published / N/A' : `${m.indicators.appealsRedressed30dPct.toFixed(2)}%`,
      scoreText: m.scores.appealsRedressed30d === null ? '0 appeals brought forward/received' : `GRAI score: ${m.scores.appealsRedressed30d.toFixed(2)}`,
      tone: m.notes.noAppeals ? { cls: 'tone-muted', text: 'No appeals' } : indicatorTone(m.indicators.appealsRedressed30dPct, 70, 40),
      explain: m.notes.noAppeals
        ? 'No appeals were brought forward or received in July 2026 (shaded cell in DARPG Section 3.4).'
        : `${fmtIN(m.raw.appealsResolved30d)} appeals redressed within 30 days (${fmtIN(m.raw.appealsBroughtForward)} brought forward + ${fmtIN(m.raw.appealsReceipts)} received).`
    },
    {
      dim: 'Efficiency · Weight 6.75% of GRAI',
      name: '3. Resolution of Corruption Category Grievances',
      display: `${m.indicators.corruptionRedressalPct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.corruptionRedressal.toFixed(2)}`,
      tone: indicatorTone(m.indicators.corruptionRedressalPct, 80, 50),
      explain: `${fmtIN(m.raw.corruptionResolved)} resolved out of ${fmtIN(m.raw.corruptionBF + m.raw.corruptionReceipts)} corruption-category cases. Note: DARPG awards 1.00 if a department has a corruption category with 0 receipts, and 0.00 if no corruption category is configured.`
    },
    {
      dim: 'Efficiency · Weight 4.50% of GRAI (Lower is better)',
      name: '4. Average Disposal Time',
      display: `${m.indicators.avgDisposalDays} Days`,
      scoreText: m.notes.avgTimeOver21Days ? 'Score: 0.00 (>21-day mandate; yellow cell)' : `GRAI score: ${m.scores.avgDisposalTime.toFixed(2)}`,
      tone: indicatorTone(m.indicators.avgDisposalDays, 10, 21, true),
      explain: m.notes.avgTimeOver21Days
        ? `Exceeds the 21-day mandate (DARPG 2024 Guidelines). Highlighted yellow in Section 3.4 and assigned a 0 score instead of a negative score.`
        : `Within the 21-day mandated average closing ceiling (Formula: 1 − days/21).`
    },
    {
      dim: 'Efficiency · Weight 6.75% of GRAI (Lower is better)',
      name: '5. GROs with >100 Grievances Pending Beyond 21 Days',
      display: `${m.indicators.groPendencyOver100Pct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.groPendencyOver100.toFixed(3)}`,
      tone: indicatorTone(m.indicators.groPendencyOver100Pct, 0, 2, true),
      explain: `${fmtIN(m.raw.grosPendingOver100Beyond21d)} out of ${fmtIN(m.raw.grosMapped)} mapped Grievance Redressal Officers held cumulative >100 grievances pending beyond 21 days.`
    },
    {
      dim: 'Feedback · Weight 15% of GRAI (Lower is better)',
      name: '6. Percentage of Appeals Filed',
      display: m.notes.noAppeals ? 'Data not published / N/A (0 appeals)' : `${m.indicators.appealsFiledPct.toFixed(2)}%`,
      scoreText: m.scores.appealsFiled === null ? '0 appeals filed' : `GRAI score: ${m.scores.appealsFiled.toFixed(2)}`,
      tone: m.notes.noAppeals ? { cls: 'tone-muted', text: 'No appeals' } : indicatorTone(m.indicators.appealsFiledPct, 8, 15, true),
      explain: `${fmtIN(m.raw.appealsReceipts)} appeals filed relative to ${fmtIN(m.raw.resolvedAfterDedup)} grievances resolved/closed (after removing duplicates).`
    },
    {
      dim: 'Feedback · Weight 15% of GRAI (July: Online-only)',
      name: '7. Resolution with "Satisfied" Citizen Remarks',
      display: m.notes.noOnlineFeedback ? 'Data not published / N/A' : `${m.indicators.feedbackResolvedPct.toFixed(2)}%`,
      scoreText: m.notes.noOnlineFeedback ? '0 online feedback received (weight shifted to Appeals)' : `GRAI score: ${m.scores.feedbackResolved.toFixed(2)}`,
      tone: m.notes.noOnlineFeedback ? { cls: 'tone-warn', text: 'Online feedback N/A' } : indicatorTone(m.indicators.feedbackResolvedPct, 25, 12),
      explain: m.notes.noOnlineFeedback
        ? 'Zero online feedback received in July 2026 during the call-centre transition. Per DARPG note, Feedback dimension weight was scored entirely on "% of Appeals Filed".'
        : `${fmtIN(m.raw.feedbackResolved)} satisfied online feedback responses out of ${fmtIN(m.raw.feedbackTotal)} total online feedback submissions (July 2026 excluded call-centre feedback during transition).`
    },
    {
      dim: 'Domain · Weight 9% of GRAI',
      name: '8. Resolution of Complaints Labelled "Urgent"',
      display: `${m.indicators.urgentResolutionPct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.urgentResolution.toFixed(2)}`,
      tone: indicatorTone(m.indicators.urgentResolutionPct, 80, 55),
      explain: `${fmtIN(m.raw.urgentResolved)} urgent grievances resolved (${fmtIN(m.raw.urgentBF)} brought forward + ${fmtIN(m.raw.urgentReceipts)} received in July).`
    },
    {
      dim: 'Domain · Weight 6% of GRAI (Lower is better)',
      name: '9. Adequacy of Categorisation (% Registered as "Others")',
      display: `${m.indicators.othersCategoryPct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.categorisationAdequacy.toFixed(2)}`,
      tone: indicatorTone(m.indicators.othersCategoryPct, 5, 15, true),
      explain: `${fmtIN(m.raw.othersCategory)} out of ${fmtIN(m.raw.receipts)} July receipts fell into the catch-all "Others" category. Lower values indicate clearer citizen-facing categorisation.`
    },
    {
      dim: 'Organisational Commitment · Weight 3% of GRAI (Lower is better)',
      name: '10. Ratio of Grievances Received vis-à-vis Mapped GROs',
      display: `${m.indicators.grievancesPerGro.toFixed(2)} / GRO`,
      scoreText: `Normalized score: ${m.scores.grievancesPerGroNorm.toFixed(2)}`,
      tone: indicatorTone(m.indicators.grievancesPerGro, 10, 30, true),
      explain: `${fmtIN(m.raw.receipts)} July receipts distributed across ${fmtIN(m.raw.grosMapped)} mapped GROs (Min across 90 M/Ds = 0.48, Max = 151.88).`
    },
    {
      dim: 'Organisational Commitment · Weight 7% of GRAI',
      name: '11. Active Grievance Redressal Officers (GROs > 5 Logins)',
      display: `${m.indicators.activeGrosPct.toFixed(2)}%`,
      scoreText: `GRAI score: ${m.scores.activeGros.toFixed(2)}`,
      tone: indicatorTone(m.indicators.activeGrosPct, 70, 40),
      explain: `${fmtIN(m.raw.activeGros)} active GROs (>5 portal logins) out of ${fmtIN(m.raw.grosMapped)} mapped GROs.`
    }
  ];

  const caveats = [];
  if (m.notes.avgTimeOver21Days) {
    caveats.push(`Average Disposal Time (${m.indicators.avgDisposalDays} days) exceeded the 21-day mandate and was assigned a 0 score in July GRAI (yellow cell in DARPG Section 3.4).`);
  }
  if (m.notes.noOnlineFeedback) {
    caveats.push(`Zero online feedback was recorded in July 2026 during the call-centre transition; Feedback dimension scoring relied entirely on "% of Appeals Filed".`);
  }
  if (m.notes.noAppeals) {
    caveats.push(`Zero appeals were brought forward or filed in July 2026 (shaded grey cell in DARPG Section 3.4).`);
  }

  const annex = m.annexure;
  const annexFacts = [
    { label: 'Cumulative Pending (Jan–Jul 2026)', val: annex.cumPending !== null ? `${fmtIN(annex.cumPending)} (Rank #${annex.cumPendingRank} in Annexure 1.3)` : 'Not listed (<1,000 pending cases)' },
    { label: 'Pending > 21 Days (Jan–Jul 2026)', val: annex.over21Days !== null ? `${fmtIN(annex.over21Days)} (Top 10 Annexure 1.4, #${annex.over21DaysRank})` : 'Not in Top 10 (>21d) Annexure 1.4' },
    { label: 'Cumulative Avg Closing Time (Jan–Jul)', val: annex.cumAvgClosingDays !== null ? `${annex.cumAvgClosingDays} days (${annex.cumAvgClosingNote})` : 'Not listed in Top 10 High/Low Annexures' },
    { label: 'Appeal Pendency (Jan–Jul 2026)', val: annex.appealPending !== null ? `${fmtIN(annex.appealPending)} (Top 10 Annexure 3.1, #${annex.appealPendingRank})` : 'Not in Top 10 Appeal Pendency Annexure' },
    { label: 'Secretary Review Meetings (July 2026)', val: annex.julyReviewMeetings > 0 ? `${annex.julyReviewMeetings} meeting(s) chaired by ${annex.julyReviewChair}` : '0 meetings listed in July 2026 table' },
    { label: 'Revamped Categorisation Status', val: annex.newCategorisationLiveDate ? `LIVE since ${annex.newCategorisationLiveDate}` : 'Not among the 36 LIVE ministries as of 31 July 2026' }
  ];

  const cardPayload = JSON.stringify({
    slug: m.slug,
    name: m.name,
    shortCode: m.shortCode,
    group: m.group,
    graiRank: m.graiRank,
    graiScore: m.graiScore,
    dimensions: m.dimensions,
    raw: {
      receipts: m.raw.receipts,
      broughtForward: m.raw.broughtForward,
      resolvedWithinTimeline: m.raw.resolvedWithinTimeline
    },
    indicators: m.indicators,
    notes: m.notes,
    annexure: { cumPending: annex.cumPending, over21Days: annex.over21Days }
  }).replace(/</g, '\\u003c');

  const body = `
    <script id="ministry-card-data" type="application/json">${cardPayload}</script>
    <div class="subpage-bar">
      <a href="/leaderboard/" class="back-link" data-i18n="detail.backToLeaderboard">← Back to Leaderboard</a>
      <a href="/" class="back-link">Command Center Hub</a>
    </div>

    <div id="problem-context-banner" class="problem-context-banner" style="display:none;"></div>

    <section class="hero section-first">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px;align-items:flex-start;">
        <div style="flex:1;min-width:260px;">
          <div class="meta-line">
            <span class="tone-orange" id="detail-group-line">Group ${esc(m.group)} (${m.group === 'A' ? '≥ 500 grievances' : '&lt; 500 grievances'})</span>
            <span class="meta-sep">·</span>
            <span>Code: ${esc(m.shortCode)}</span>
            <span class="meta-sep">·</span>
            <span id="detail-month-label">${esc(monthData.label)} Report Card</span>
          </div>
          <h1 class="hero-title" style="margin-top:8px;margin-bottom:12px;font-size:clamp(1.6rem,3vw,2.35rem);">${esc(m.name)}</h1>
          <div style="margin-bottom:14px;">
            ${renderMonthSelector('detail')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;">
            <button id="btn-download-png" type="button" class="btn btn-primary" data-i18n="detail.downloadPng">Download PNG Card</button>
            <button id="btn-copy-ministry-facts" type="button" class="btn btn-secondary" data-i18n="actions.copyKeyFacts">Copy Key Facts</button>
            <button id="btn-copy-ministry-citation" type="button" class="btn btn-secondary" data-i18n="detail.copyCitation">Copy Citation</button>
            <a href="/compare/?a=${esc(m.slug)}&b=${m.slug === 'department-of-posts' ? 'ministry-of-railways' : 'department-of-posts'}" class="btn btn-secondary" data-i18n="detail.compareThis">Compare with Another Ministry</a>
          </div>
        </div>

        <div style="display:flex;gap:18px;flex-wrap:wrap;">
          <div style="padding:16px 22px;background:var(--bg);border:1px solid var(--orange-border);border-radius:var(--radius-md);min-width:155px;">
            <div class="kpi-label"><span data-i18n="detailExtra.officialScore">Official GRAI Score</span>${renderTermTip('GRAI')}</div>
            <div id="detail-grai-score" class="kpi-value tone-orange" style="font-size:2.1rem;margin-top:4px;">${fmtScore(m.graiScore)}</div>
            <div class="kpi-note" data-i18n="detailExtra.outOfOne">Out of 1.000</div>
          </div>
          <div style="padding:16px 22px;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);min-width:155px;">
            <div class="kpi-label" data-i18n="detailExtra.officialRank">Official GRAI Rank</div>
            <div id="detail-grai-rank" class="kpi-value" style="font-size:2.1rem;margin-top:4px;">#${m.graiRank}</div>
            <div id="detail-rank-sub" class="kpi-note">of ${m.group === 'A' ? 44 : 46} in Group ${esc(m.group)}</div>
          </div>
        </div>
      </div>

      ${caveats.length ? `<div id="detail-caveats-box" class="notice-box" style="margin-top:20px;"><strong>Official PDF Data Notes:</strong> ${caveats.map(esc).join(' ')}</div>` : '<div id="detail-caveats-box" class="notice-box" style="margin-top:20px;display:none;"></div>'}
      <div class="source-note">
        <span id="detail-source-line" data-i18n="sourceLine">${ACTIVE_SOURCE_CITATION}</span>
        <span id="detail-raw-summary">July Receipts: ${fmtIN(m.raw.receipts)} · Brought Forward: ${fmtIN(m.raw.broughtForward)} · Resolved ≤21d: ${fmtIN(m.raw.resolvedWithinTimeline)} · Resolved (deduped): ${fmtIN(m.raw.resolvedAfterDedup)}</span>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title" id="detail-dims-title" data-i18n="detail.dimensionsTitle">Four GRAI Dimensions (${esc(monthData.label)})</h2>
        <span class="meta-line" id="detail-dims-sum">Weighted contributions sum to Official GRAI Score (${fmtScore(m.graiScore)})</span>
      </div>
      <div id="detail-dims-grid" class="grid-2">
        ${dims.map((d) => {
          const pct = Math.min(100, (d.score / d.max) * 100);
          const barCls = pct >= 72 ? 'good' : (pct >= 48 ? '' : 'warn');
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
                <div>
                  <strong style="font-size:0.98rem;">${d.name}</strong>
                  <span style="font-size:0.8rem;color:var(--ink-muted);margin-left:6px;">Weight ${d.weight}</span>
                </div>
                <span class="num" style="font-weight:600;font-size:0.98rem;">${d.score.toFixed(3)} <span style="color:var(--ink-muted);font-weight:400;">/ ${d.max.toFixed(2)}</span></span>
              </div>
              <div class="dim-bar-track"><div class="dim-bar-fill ${barCls}" style="width:${pct.toFixed(1)}%"></div></div>
              <p class="kpi-note" style="margin:10px 0 0;">${d.desc}</p>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title" data-i18n="detail.indicatorsTitle">All 11 GRAI Indicators — Plain-English Breakdown</h2>
          <p class="meta-line" style="margin-top:6px;">
            <span>Key terms: ATR${renderTermTip('ATR')}</span>
            <span class="meta-sep">·</span>
            <span>GRO${renderTermTip('GRO')}</span>
            <span class="meta-sep">·</span>
            <span>Appeals${renderTermTip('Appeals')}</span>
          </p>
        </div>
        <a href="/methodology/" style="font-size:0.875rem;font-weight:600;">How indicators are calculated →</a>
      </div>
      <div class="indicator-grid">
        ${indicators.map((ind) => `
          <div class="indicator-row">
            <div class="meta-line">
              <span>${ind.dim}</span>
              <span class="meta-sep">·</span>
              <span class="${ind.tone.cls}" style="font-weight:600;">${ind.tone.text}</span>
            </div>
            <div class="indicator-head">
              <div class="indicator-name">${ind.name}</div>
              <div class="indicator-val ${ind.tone.cls}">${ind.display}</div>
            </div>
            <div class="meta-line" style="font-size:0.76rem;"><span>${ind.scoreText}</span></div>
            <p class="indicator-explain" style="margin:2px 0 0;">${ind.explain}</p>
          </div>
        `).join('')}
      </div>
      <div class="source-note">
        <span>${SOURCE_CITATION} (Sections 3.2–3.6 &amp; Annexure 4 RCA)</span>
      </div>
    </section>

    <section class="section">
      <div class="card">
        <h2 class="section-title" data-i18n="detail.annexureTitle" style="margin-bottom:14px;">Jan–Jul 2026 Cumulative &amp; Governance Context</h2>
        <div class="grid-2">
          ${annexFacts.map((f) => `
            <div style="padding:10px 0;border-top:1px solid var(--border);">
              <div class="kpi-label">${f.label}</div>
              <div style="font-weight:600;margin-top:3px;font-size:0.93rem;">${esc(f.val)}</div>
            </div>
          `).join('')}
        </div>
        ${m.recurringCategories.length ? `
          <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);">
            <div class="kpi-label" style="margin-bottom:6px;">Featured in Chapter 5 Recurring Citizen Friction (2022–2025)</div>
            ${m.recurringCategories.map((c) => `
              <p style="margin:6px 0;font-size:0.88rem;">
                <strong>#${c.rank} ${esc(c.plainTitle)}</strong> (${fmtIN(c.total)} cases, 2022–2025): ${esc(c.summary)}
                <a href="/trends/#recurring-issues" style="margin-left:6px;font-weight:600;">View full analysis →</a>
              </p>
            `).join('')}
          </div>
        ` : ''}
        <div class="source-note">
          <span>${ACTIVE_SOURCE_CITATION} (Chapters 5, 6, 7 &amp; Annexures 1–3)</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="card">
        <div class="section-header" style="margin-bottom:10px;">
          <div>
            <h2 class="section-title" style="font-size:1.25rem;">Monthly Performance History</h2>
            <p class="section-desc" style="font-size:0.84rem;">${m.history.length === 1 ? 'Baseline loaded from July 2026 (Report No. 51). Automatically expands as past (Jan–Jun 2026) and upcoming (Aug 2026+) official DARPG monthly JSON reports are added.' : `Showing ${m.history.length} chronologically loaded official DARPG monthly reports.`}</p>
          </div>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th class="sticky-col" style="min-width:160px;">Report Month</th>
                <th class="num-col">GRAI Score</th>
                <th class="num-col">Rank (Group)</th>
                <th class="num-col">Monthly Receipts</th>
                <th class="num-col">Avg Closing Days</th>
                <th class="num-col">ATR ≤21d %</th>
              </tr>
            </thead>
            <tbody>
              ${m.history.map((h) => `
                <tr>
                  <td class="sticky-col" style="min-width:160px;"><strong>${esc(h.label)}</strong>${h.reportNumber ? ` <span class="tone-muted">(No. ${h.reportNumber})</span>` : ''}</td>
                  <td class="num-col tone-orange"><strong>${fmtScore(h.graiScore)}</strong></td>
                  <td class="num-col">#${h.graiRank} <span class="tone-muted">(${esc(h.group)})</span></td>
                  <td class="num-col">${fmtIN(h.receipts)}</td>
                  <td class="num-col">${h.avgDisposalDays} d</td>
                  <td class="num-col">${h.atrWithin21dPct.toFixed(2)}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    ${(() => {
      const portal = getOfficialPortal(m.slug);
      return `
    <section class="section">
      <div class="card">
        <div class="section-header" style="margin-bottom:6px;">
          <div>
            <h2 class="section-title" style="font-size:1.25rem;" data-i18n="portals.title">Official Portals &amp; Verification</h2>
            <p class="section-desc" style="font-size:0.84rem;" data-i18n="portals.subtitle">File or track grievances directly on Government of India portals, or verify figures in official DARPG publications.</p>
          </div>
        </div>
        <div class="portal-grid">
          <a href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer" class="portal-link-card">
            <span class="portal-link-kicker" data-i18n="portals.cpgramsKicker">File / Track Grievance</span>
            <span class="portal-link-title" data-i18n="portals.cpgramsTitle">Official CPGRAMS Portal ↗</span>
            <span class="portal-link-url">https://pgportal.gov.in</span>
          </a>
          <a href="https://darpg.gov.in" target="_blank" rel="noopener noreferrer" class="portal-link-card">
            <span class="portal-link-kicker" data-i18n="portals.darpgKicker">Verify Source Reports</span>
            <span class="portal-link-title" data-i18n="portals.darpgTitle">DARPG Monthly Reports Archive ↗</span>
            <span class="portal-link-url">https://darpg.gov.in</span>
          </a>
          <a href="${esc(portal.url)}" target="_blank" rel="noopener noreferrer" class="portal-link-card">
            <span class="portal-link-kicker" data-i18n="portals.ministryKicker">Ministry / Department Portal</span>
            <span class="portal-link-title">${esc(portal.label)} ↗</span>
            <span class="portal-link-url">${esc(portal.url)}</span>
          </a>
        </div>
      </div>
    </section>`;
    })()}
  `;

  return renderShell({
    title: `${m.name} — ${monthData.label} Report Card`,
    description: `${m.name} ranked #${m.graiRank} in Group ${m.group} with a GRAI score of ${fmtScore(m.graiScore)} and ${m.indicators.avgDisposalDays}-day average resolution time in DARPG CPGRAMS ${monthData.label}.`,
    activeNav: 'leaderboard',
    bodyHtml: body,
    canonicalPath: `/ministry/${m.slug}/`,
    accent: 'orange'
  });
}

function buildComparePage() {
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link">← Back to Hub</a>
      <span class="meta-line"><a href="/leaderboard/">Open Full Leaderboard →</a></span>
    </div>
    <section class="section-first">
      <div class="page-head-row">
        <div>
          <div class="meta-line"><span class="tone-cyan">All 90 Central Ministries</span><span class="meta-sep">·</span><span id="cmp-month-badge">${esc(monthData.label)} GRAI Comparison</span></div>
          <h1 class="section-title" style="margin-top:6px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="compare.title">Side-by-Side Ministry Comparison</h1>
        </div>
        ${renderMonthSelector('compare')}
      </div>
      <p class="section-desc" data-i18n="compare.subtitle">${esc(enDict.compare.subtitle)}</p>
    </section>

    <section class="section" style="margin-top:24px;">
      <div class="card">
        <div class="compare-controls">
          <div>
            <label for="compare-a" class="field-label" data-i18n="compare.selectA">First Ministry / Department</label>
            <select id="compare-a" class="select-input"></select>
          </div>
          <div style="display:flex;gap:8px;">
            <button id="compare-swap" type="button" class="btn btn-secondary" data-i18n="compare.swap">Swap</button>
            <button id="compare-copy-link" type="button" class="btn btn-secondary" data-i18n="compare.copyLink">Copy Link</button>
          </div>
          <div>
            <label for="compare-b" class="field-label" data-i18n="compare.selectB">Second Ministry / Department</label>
            <select id="compare-b" class="select-input"></select>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="margin-top:20px;">
      <div id="cmp-summary" class="grid-2"></div>
    </section>

    <section class="section" style="margin-top:20px;">
      <div class="card">
        <div class="chart-card-head">
          <div>
            <h2 class="section-title" style="font-size:1.25rem;">Four GRAI Dimensions (% of Maximum Possible Score)${renderTermTip('GRAI')}</h2>
            <p class="section-desc">Normalizes each dimension to 0–100% of its maximum weight (Efficiency 0.45, Feedback 0.30, Domain 0.15, Org Commitment 0.10).</p>
          </div>
          <div class="chart-actions">
            <div class="segmented">
              <button type="button" class="seg-btn active" data-chart-mode="bar">Grouped Bar</button>
              <button type="button" class="seg-btn" data-chart-mode="radar">Radar</button>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-compare" data-export-title="Side-by-Side GRAI Dimension Comparison" data-export-filename="cpgrams-compare-july-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="chart-compare" aria-label="Side-by-side GRAI Dimension Comparison Chart"></canvas>
        </div>
        <div class="source-note"><span>${SOURCE_CITATION}</span></div>
      </div>
    </section>

    <section class="section" style="margin-top:20px;">
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th class="sticky-col">Metric / Indicator</th>
              <th class="num-col" id="cmp-head-a">Ministry A</th>
              <th class="num-col" id="cmp-head-b">Ministry B</th>
            </tr>
          </thead>
          <tbody id="cmp-tbody"></tbody>
        </table>
      </div>
      <div class="source-note"><span>${SOURCE_CITATION}</span></div>
    </section>
  `;

  return renderShell({
    title: 'Compare Ministries',
    description: 'Side-by-side comparison of any two Central Ministries across July 2026 GRAI scores, 4 dimensions, average closing time, and 11 indicators.',
    activeNav: 'compare',
    bodyHtml: body,
    includeChartJs: true,
    canonicalPath: '/compare/',
    accent: 'cyan'
  });
}

function buildTrendsPage() {
  const s = seriesData;
  const anx = s.annexures;

  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <div class="meta-line">
        <a href="#monthly-trend">Monthly Trend</a>
        <span class="meta-sep">·</span>
        <a href="#snapshot-splits">Visual Splits</a>
        <span class="meta-sep">·</span>
        <a href="#recurring-issues" class="tone-warn">Citizen Friction</a>
        <span class="meta-sep">·</span>
        <a href="#state-users">36 States</a>
        <span class="meta-sep">·</span>
        <a href="#annexures">Annexures</a>
      </div>
    </div>
    <section class="section-first">
      <div class="meta-line"><span class="tone-good">2022–2026 Longitudinal Data</span><span class="meta-sep">·</span><span>Chapter 5 + Jan–Jul 2026 Annexures</span></div>
      <h1 class="section-title" style="margin-top:6px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="trendsPage.title">Friction &amp; Trends (2022–2026)</h1>
      <p class="section-desc" data-i18n="trendsPage.subtitle">2026 monthly grievance trends, visual share breakdowns, appeals, CSC outreach, 36-State new user registrations, Chapter 5 recurring citizen bottlenecks (2022–2025), Jan–Jul cumulative annexures, Secretary review meetings, and Chapter 11 resolution cases.</p>
    </section>

    <!-- 2026 Monthly National Trend Chart -->
    <section id="monthly-trend" class="section">
      <div class="card">
        <div class="chart-card-head">
          <div>
            <h2 class="section-title"><span data-i18n="charts.monthlyTrendTitle">2026 Monthly National Trend (Jan – Jul 2026)</span>${renderTermTip('Pendency')}</h2>
            <p class="section-desc" data-i18n="charts.monthlyTrendDesc">Monthly grievances received, disposed, and end-of-month pendency across Central Ministries/Departments.</p>
          </div>
          <div class="chart-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-monthly-trend" data-export-title="2026 Monthly National Trend (Jan – Jul 2026)" data-export-filename="cpgrams-monthly-trend-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
            <a href="/leaderboard/" class="btn btn-secondary btn-sm" data-i18n="nav.leaderboard">Leaderboard</a>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="chart-monthly-trend" aria-label="2026 Monthly Received, Disposal and Pendency Chart"></canvas>
        </div>
        <div class="source-note">
          <span data-i18n="sourceLine">${SOURCE_CITATION}</span>
          <span>Jan–Jul 2026 Cumulative: ${fmtIN(s.cumulativeOverview.grievancesNewReceipts)} new receipts · ${fmtIN(s.cumulativeOverview.grievancesTotalDisposal)} disposed</span>
        </div>
      </div>
    </section>

    <!-- July 2026 Visual Doughnut Breakdowns (Instant Understanding) -->
    <section id="snapshot-splits" class="section">
      <div class="grid-2">
        <div class="card">
          <div class="chart-card-head">
            <div>
              <h2 class="section-title" style="font-size:1.2rem;"><span data-i18n="trendsPage.pendingAgeTitle">Pending Age Split (${esc(monthData.label)})</span>${renderTermTip('Pendency')}</h2>
              <p class="section-desc" style="font-size:0.84rem;">Out of <strong>${fmtIN(monthData.national.pending)}</strong> pending grievances: <strong>~${monthData.national.pendingUnder21DaysPct}%</strong> are &lt; 21 days vs <strong>${100 - monthData.national.pendingUnder21DaysPct}%</strong> &gt; 21 days.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-pending-age" data-export-title="Pending Age Split — 83,866 Pending Cases (July 2026)" data-export-filename="cpgrams-pending-age-split-july-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
          </div>
          <div class="chart-container-doughnut">
            <canvas id="chart-pending-age" aria-label="July 2026 Pending Age Split Doughnut Chart"></canvas>
          </div>
          <div class="source-note"><span>${ACTIVE_SOURCE_CITATION} (Key Highlights)</span></div>
        </div>

        <div class="card">
          <div class="chart-card-head">
            <div>
              <h2 class="section-title" style="font-size:1.2rem;" data-i18n="trendsPage.top3ShareTitle">Top 3 High-Volume Ministries Share (${esc(monthData.label)})</h2>
              <p class="section-desc" style="font-size:0.84rem;">Labour (32,990), Banking (30,876) &amp; Home Affairs (9,973) account for <strong>33%</strong> of <strong>${fmtIN(monthData.national.received)}</strong> portal receipts vs <strong>67%</strong> across all other 87 ministries.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-top3-share" data-export-title="Top 3 High-Volume Ministries Share (July 2026 — 2,20,909 Receipts)" data-export-filename="cpgrams-top3-volume-share-july-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
          </div>
          <div class="chart-container-doughnut">
            <canvas id="chart-top3-share" aria-label="July 2026 Top 3 High-Volume Ministries Share Doughnut Chart"></canvas>
          </div>
          <div class="source-note"><span>${ACTIVE_SOURCE_CITATION} (Chapter 1 Key Highlights)</span></div>
        </div>
      </div>
    </section>

    <!-- Chapter 5 Top 10 Recurring Issues -->
    <section id="recurring-issues" class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title" data-i18n="trendsPage.frictionTitle">Top 10 Recurring Citizen Friction Categories (2022–2025)</h2>
          <p class="section-desc">${fmtIN(categoriesData.totalFourYearGrievances)} total grievances across nine Central Ministries &amp; Departments · ${esc(categoriesData.sampleNote)}</p>
        </div>
      </div>

      <div class="notice-box" style="margin-bottom:18px;">
        <strong>2025 Taxonomy Re-Categorisation Caveat:</strong> ${esc(categoriesData.caveat2025)}
      </div>

      <div class="grid-2">
        ${categoriesData.categories.map((c) => {
          const factsText = [
            `#${c.rank} Citizen Friction: ${c.plainTitle} (${c.ministryName})`,
            `• 4-Year Total (2022–2025): ${fmtIN(c.total)} grievances (2022: ${fmtIN(c.yearly['2022'])}, 2023: ${fmtIN(c.yearly['2023'])}, 2024: ${fmtIN(c.yearly['2024'])}, 2025: ${fmtIN(c.yearly['2025'])})`,
            `• Key Finding (ATR): ${c.summary}`,
            `• Official ${SOURCE_CITATION} (Chapter 5) · Visualized via ${SITE_NAME}`
          ].join('\n');
          const citeText = `#${c.rank} ${c.plainTitle} (${c.ministryName}): ${fmtIN(c.total)} grievances (2022–2025). ${SOURCE_CITATION} (Chapter 5). Visualized via ${SITE_NAME}.`;
          return `
          <article class="card story-card">
            <div>
              <div class="meta-line">
                <span>Rank #${c.rank}</span>
                <span class="meta-sep">·</span>
                <a href="/ministry/${esc(c.ministrySlug)}/" style="font-weight:600;">${esc(c.ministryName)}</a>
                <span class="meta-sep">·</span>
                <span class="num">${fmtIN(c.total)} (4-yr total)</span>
              </div>
              <h3 style="margin:8px 0 4px;font-size:1.06rem;">${esc(c.plainTitle)}</h3>
              <div class="kpi-note" style="margin-bottom:8px;">Official Category: <em>${esc(c.category)}</em></div>
              <p style="margin:0 0 8px;font-size:0.875rem;color:var(--ink-secondary);line-height:1.55;">${esc(c.summary)}</p>
              <p style="margin:0;font-size:0.83rem;color:var(--ink-muted);"><strong>Citizen Feedback Pattern:</strong> ${esc(c.citizenFeedback)}</p>
            </div>
            <div>
              <div class="story-years">
                <div class="year-cell"><span class="year-label">2022</span><span class="year-val">${fmtIN(c.yearly['2022'])}</span></div>
                <div class="year-cell"><span class="year-label">2023</span><span class="year-val">${fmtIN(c.yearly['2023'])}</span></div>
                <div class="year-cell"><span class="year-label">2024</span><span class="year-val">${fmtIN(c.yearly['2024'])}</span></div>
                <div class="year-cell"><span class="year-label">2025${c.taxonomyNote ? ' *' : ''}</span><span class="year-val">${fmtIN(c.yearly['2025'])}</span></div>
              </div>
              <div class="story-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-copy-friction-facts="${esc(factsText)}" data-i18n="actions.copyKeyFacts">Copy Key Facts</button>
                <button type="button" class="btn btn-secondary btn-sm" data-copy-friction-cite="${esc(citeText)}" data-i18n="detail.copyCitation">Copy Citation</button>
              </div>
              <div class="source-note" style="margin-top:8px;padding-top:8px;"><span>${SOURCE_CITATION}</span></div>
            </div>
          </article>
        `;
        }).join('')}
      </div>
    </section>

    <!-- Appeals & CSC Charts -->
    <section id="appeals" class="section">
      <div class="grid-2">
        <div class="card">
          <div class="chart-card-head">
            <div>
              <h2 class="section-title" style="font-size:1.25rem;"><span data-i18n="charts.appealsTrendTitle">Appeals Volume &amp; Pendency (Jan – Jul 2026)</span>${renderTermTip('Appeals')}</h2>
              <p class="section-desc" style="font-size:0.85rem;">Average closing time of appeals: <strong>${s.cumulativeOverview.appealsAvgClosingDays} days</strong> · <strong>${s.cumulativeOverview.appealsOver30DaysMinistriesCount}</strong> Ministries/Departments exceed the 30-day standard.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-appeals-trend" data-export-title="Appeals Volume & Pendency (Jan – Jul 2026)" data-export-filename="cpgrams-appeals-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
          </div>
          <div class="chart-container">
            <canvas id="chart-appeals-trend" aria-label="Jan to Jul 2026 Monthly Appeals Chart"></canvas>
          </div>
          <div class="source-note"><span>${SOURCE_CITATION} (Chapter 10)</span></div>
        </div>

        <div id="csc" class="card">
          <div class="chart-card-head">
            <div>
              <h2 class="section-title" style="font-size:1.25rem;" data-i18n="charts.cscTrendTitle">Grievances Filed via Common Service Centres (CSCs)</h2>
              <p class="section-desc" style="font-size:0.85rem;">July 2026 CSC filings: <strong>${fmtIN(s.cumulativeOverview.cscJulyReceipts)}</strong> receipts · <strong>${fmtIN(s.cumulativeOverview.cscJulyDisposed)}</strong> disposed · <strong>${fmtIN(s.cumulativeOverview.cscJulyPending)}</strong> pending (5+ lakh CSCs).</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-csc-trend" data-export-title="Grievances Filed via Common Service Centres (Jan – Jul 2026)" data-export-filename="cpgrams-csc-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
          </div>
          <div class="chart-container">
            <canvas id="chart-csc-trend" aria-label="Jan to Jul 2026 Monthly CSC Filings Chart"></canvas>
          </div>
          <div class="source-note"><span>${SOURCE_CITATION} (Chapter 9)</span></div>
        </div>
      </div>
    </section>

    <!-- State-wise New User Registrations -->
    <section id="state-users" class="section">
      <div class="card">
        <div class="chart-card-head">
          <div>
            <h2 class="section-title" data-i18n="charts.stateUsersTitle">State &amp; UT New User Registrations — July 2026</h2>
            <p class="section-desc">1,07,186 new users registered nationally in July 2026 (Jan–Jul 2026 total: 5,48,485). Uttar Pradesh (17,819), West Bengal (12,982), and Maharashtra (10,156) account for 38%.</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-export-chart="chart-state-users" data-export-title="Top 15 States — New User Registrations (July 2026)" data-export-filename="cpgrams-state-users-july-2026.png" data-i18n="actions.downloadChartPng">Download Chart PNG</button>
        </div>
        <div class="grid-2" style="align-items:start;">
          <div class="chart-container chart-container-tall">
            <canvas id="chart-state-users" aria-label="Top 15 States New User Registrations July 2026"></canvas>
          </div>
          <div>
            <input id="state-filter" class="text-input" style="margin-bottom:10px;height:40px;" type="search" placeholder="Search any of the 36 States / UTs..." aria-label="Filter States and UTs" />
            <div class="table-scroll" style="max-height:330px;overflow-y:auto;">
              <table class="data-table">
                <thead>
                  <tr>
                    <th class="sticky-col" style="min-width:170px;">State / Union Territory</th>
                    <th class="num-col">July 2026 New Users</th>
                  </tr>
                </thead>
                <tbody id="state-tbody">
                  ${s.stateNewUsersJuly2026.map((r) => `
                    <tr>
                      <td class="sticky-col" style="min-width:170px;">${esc(r.state)}</td>
                      <td class="num-col">${fmtIN(r.users)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="source-note">
          <span>${SOURCE_CITATION} (Chapter 8, Page 43 State Map)</span>
          <span>36 State/UT map values sum to 1,06,657; national portal total is 1,07,186</span>
        </div>
      </div>
    </section>

    <!-- Jan-Jul 2026 Cumulative Annexures -->
    <section id="annexures" class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title" data-i18n="trendsPage.annexuresTitle">Jan–Jul 2026 Cumulative Annexures</h2>
          <p class="section-desc">Verified 7-month performance tables (1st January 2026 to 31st July 2026) from Annexures 1, 2, and 3 of Report No. 51.</p>
        </div>
      </div>

      <div class="segmented" style="margin-bottom:16px;" role="tablist">
        <button type="button" class="seg-btn active" data-anx-tab="over21">Highest Pending &gt;21 Days (Top 10)</button>
        <button type="button" class="seg-btn" data-anx-tab="closing">Longest vs Fastest Avg Closing Time</button>
        <button type="button" class="seg-btn" data-anx-tab="appeals">Appeal Pendency &amp; Highest % Appeals</button>
        <button type="button" class="seg-btn" data-anx-tab="governance">Secretary Reviews &amp; Categorisation</button>
      </div>

      <div data-anx-panel="over21">
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th class="sticky-col">Ministry / Department</th>
                <th class="num-col">Rank</th>
                <th class="num-col">Total Pending (Jan–Jul)</th>
                <th class="num-col">Pending &gt; 21 Days</th>
                <th class="num-col">Share &gt; 21 Days</th>
              </tr>
            </thead>
            <tbody>
              ${anx.pendingOver21Days.map((r) => {
                const m = bySlug[r.slug];
                const share = (r.over21Days / r.pending * 100).toFixed(1);
                return `<tr>
                  <td class="sticky-col"><a class="ministry-link" href="/ministry/${esc(r.slug)}/">${esc(m.name)}</a></td>
                  <td class="num-col">#${r.rank}</td>
                  <td class="num-col">${fmtIN(r.pending)}</td>
                  <td class="num-col tone-alert"><strong>${fmtIN(r.over21Days)}</strong></td>
                  <td class="num-col">${share}%</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div class="source-note"><span>${SOURCE_CITATION} (Annexure 1.4, Pages 51–52)</span></div>
      </div>

      <div data-anx-panel="closing" style="display:none;">
        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;">Longest Average Closing Time (Disposed &gt; 100)</h3>
            <ol class="rank-list">
              ${anx.highAvgClosingTime.map((r) => `
                <li class="rank-row">
                  <span class="rank-num">#${r.rank}</span>
                  <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(bySlug[r.slug].name)}</a>
                  <span class="rank-val tone-alert">${r.avgDays} days</span>
                </li>
              `).join('')}
            </ol>
            <div class="source-note"><span>${SOURCE_CITATION} (Annexure 2.1)</span></div>
          </div>
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;">Fastest Average Closing Time (Disposed &gt; 100)</h3>
            <ol class="rank-list">
              ${anx.lowAvgClosingTime.map((r) => `
                <li class="rank-row">
                  <span class="rank-num">#${r.rank}</span>
                  <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(bySlug[r.slug].name)}</a>
                  <span class="rank-val tone-good">${r.avgDays} ${r.avgDays === 1 ? 'day' : 'days'}</span>
                </li>
              `).join('')}
            </ol>
            <div class="source-note"><span>${SOURCE_CITATION} (Annexure 2.2)</span></div>
          </div>
        </div>
      </div>

      <div data-anx-panel="appeals" style="display:none;">
        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;">Highest Pending Appeals (Jan–Jul 2026)</h3>
            <ol class="rank-list">
              ${anx.maxAppealPendency.map((r) => `
                <li class="rank-row">
                  <span class="rank-num">#${r.rank}</span>
                  <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(bySlug[r.slug].name)}</a>
                  <span class="rank-val tone-warn">${fmtIN(r.pending)}</span>
                </li>
              `).join('')}
            </ol>
            <div class="source-note"><span>${SOURCE_CITATION} (Annexure 3.1)</span></div>
          </div>
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;">Highest % of Appeals Filed (Appeals &gt; 100)</h3>
            <ol class="rank-list">
              ${anx.maxAppealPercentage.map((r) => `
                <li class="rank-row">
                  <span class="rank-num">#${r.rank}</span>
                  <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(bySlug[r.slug].name)}</a>
                  <span class="rank-val">${r.pctAppeals}%</span>
                </li>
              `).join('')}
            </ol>
            <div class="source-note"><span>${SOURCE_CITATION} (Annexure 3.3)</span></div>
          </div>
        </div>
      </div>

      <div data-anx-panel="governance" style="display:none;">
        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 6px;font-size:1.05rem;">Secretary Review Meetings — July 2026</h3>
            <p class="kpi-note" style="margin:0 0 12px;">17 meetings conducted and 25 cases resolved in July 2026 (398 meetings &amp; 1,878 cases resolved cumulatively since Feb 2025).</p>
            <ol class="rank-list">
              ${s.secretaryReviewMeetings.julyBreakdown.map((r, idx) => `
                <li class="rank-row">
                  <span class="rank-num">${idx + 1}.</span>
                  <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(r.name)}</a>
                  <span class="rank-val">${r.meetings} (${esc(r.chairedBy)})</span>
                </li>
              `).join('')}
            </ol>
            <div class="source-note"><span>${SOURCE_CITATION} (Chapter 7)</span></div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 6px;font-size:1.05rem;">Revamped Categorisation Rollout (36 of 44 LIVE)</h3>
            <p class="kpi-note" style="margin:0 0 12px;">Uniform key categories: ${s.categorisationRollout.uniformKeyCategories.join(' · ')}.</p>
            <div style="max-height:360px;overflow-y:auto;">
              <ol class="rank-list">
                ${s.categorisationRollout.liveMinistries.map((r, idx) => `
                  <li class="rank-row">
                    <span class="rank-num">${idx + 1}.</span>
                    <a class="rank-name" href="/ministry/${esc(r.slug)}/">${esc(bySlug[r.slug].name)}</a>
                    <span class="kpi-note" style="white-space:nowrap;">${esc(r.liveDate)}</span>
                  </li>
                `).join('')}
              </ol>
            </div>
            <div class="source-note"><span>${SOURCE_CITATION} (Chapter 6)</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Documented Citizen Resolution Stories -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title" data-i18n="trendsPage.storiesTitle">Documented Resolution Cases (Chapter 11)</h2>
          <p class="section-desc">Four illustrative citizen grievances documented in the July 2026 DARPG report showing end-to-end administrative routing.</p>
        </div>
      </div>
      <div class="grid-2">
        ${s.successStories.map((st) => `
          <article class="card">
            <div class="meta-line">
              <a href="/ministry/${esc(st.ministrySlug)}/" style="font-weight:600;">${esc(st.ministryName)}</a>
              <span class="meta-sep">·</span>
              <span class="tone-good" style="font-weight:600;">${esc(st.amount)}</span>
              <span class="meta-sep">·</span>
              <span>${esc(st.turnaround)}</span>
            </div>
            <h3 style="margin:8px 0 6px;font-size:1.04rem;">${esc(st.title)}</h3>
            <p style="margin:0 0 10px;font-size:0.875rem;color:var(--ink-secondary);">${esc(st.summary)}</p>
            <div class="kpi-note">Routing: ${esc(st.routingPath)}</div>
            <div class="source-note"><span>${SOURCE_CITATION} (Chapter 11)</span></div>
          </article>
        `).join('')}
      </div>
    </section>
  `;

  return renderShell({
    title: 'Friction & Trends (2022–2026)',
    description: 'Explore Chapter 5 recurring citizen grievance categories (2022–2025), 2026 monthly appeals & CSC trends, 36-State new user registrations, and Jan–Jul 2026 cumulative annexures.',
    activeNav: 'trends',
    bodyHtml: body,
    includeChartJs: true,
    canonicalPath: '/trends/',
    accent: 'emerald'
  });
}

function buildMethodologyPage() {
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <span class="meta-line"><a href="/future/" data-i18n="nav.future">Future Modules</a></span>
    </div>
    <section class="section-first prose">
      <div class="meta-line"><span class="tone-violet">Verification &amp; Scoring Guide</span><span class="meta-sep">·</span><span>DARPG GRAI Framework</span></div>
      <h1 class="section-title" style="margin-top:8px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="methodologyPage.title">GRAI Methodology &amp; Official July 2026 Caveats</h1>
      <p>The <strong>Grievance Redressal and Assessment Index (GRAI)</strong> was introduced by the Department of Administrative Reforms and Public Grievances (DARPG) in May 2023 to help Central Ministries and Departments evaluate strengths and operational bottlenecks in public grievance redressal.</p>

      <div class="notice-box" style="margin:20px 0;">
        <strong>Two Critical Methodological Notes for July 2026 (Report No. 51):</strong>
        <ul style="margin:8px 0 0;padding-left:18px;">
          <li><strong>Normalization Removed (Since February 2026):</strong> To make GRAI calculations directly verifiable from raw numbers, DARPG removed normalization across indicators from February 2026 onwards—only Indicator #10 (<em>Ratio of Grievances Received vis-à-vis GROs</em>) retains min-max normalization (July range: Min 0.48, Max 151.88).</li>
          <li><strong>Online-Only Feedback in July 2026 ("Samadhan Didi" Transition):</strong> Due to the transition to CPGRAMS's new multilingual feedback call centre during July 2026, only <em>online feedback</em> data was used in July GRAI scores. Regular call-centre feedback resumes from August 2026. Ministries receiving zero online feedback (Ministry of DoNER, Department of Official Language, and Ministry of Parliamentary Affairs) had their entire 30% Feedback dimension scored solely on <em>% of Appeals Filed</em>.</li>
        </ul>
      </div>

      <h2>21-Day Mandated Closing Time &amp; Special Cell Rules</h2>
      <ul>
        <li><strong>21-Day Mandate:</strong> Per DARPG's Comprehensive Guidelines for Grievance Redressal (2024), 21 days is the mandated average closing time ceiling.</li>
        <li><strong>Yellow Cells (&gt;21 Days Average Disposal Time):</strong> Ministries whose July average disposal time exceeded 21 days (Department of Food &amp; Public Distribution 62d, Ministry of Petroleum &amp; Natural Gas 48d, Department of Economic Affairs ACC Division 43d, CBDT 32d, Department of Defence Finance 27d, and Staff Selection Commission 22d) were assigned a score of <strong>0</strong> instead of a negative value.</li>
        <li><strong>Corruption Category Rule:</strong> Ministries having a configured corruption grievance category but receiving zero corruption grievances receive full score (1.00); ministries without a configured corruption category receive 0.00.</li>
        <li><strong>Group Classification:</strong> Group A comprises 44 Ministries/Departments with ≥ 500 grievances; Group B comprises 46 Ministries/Departments with &lt; 500 grievances.</li>
        <li><strong>Gross Portal Receipts vs. GRAI Input Receipts:</strong> Chapter 1 Key Highlights reports gross portal receipts (e.g., Labour 32,990; Banking 30,876; Home Affairs 9,973), whereas Section 3.2/3.3 GRAI tables report GRAI-eligible inputs. Both sets of official figures are preserved transparently on this site.</li>
      </ul>

      <h2>Four Dimensions &amp; 11 Indicators Formula Table</h2>
    </section>

    <section class="section" style="margin-top:16px;">
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th class="sticky-col">Dimension (Weight)</th>
              <th>#</th>
              <th>Indicator</th>
              <th>Orientation</th>
              <th class="num-col">GRAI Share</th>
              <th>Official Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="sticky-col">Efficiency (45%)</td><td class="num-col">1</td><td>% Grievances Resolved with ATRs within 21 Days</td><td>Positive</td><td class="num-col">20.25%</td><td class="num">(Resolved w/ ATR ÷ (BF + Receipts)) × 100</td></tr>
            <tr><td class="sticky-col">Efficiency (45%)</td><td class="num-col">2</td><td>% Appeals Redressed within 30 Days</td><td>Positive</td><td class="num-col">6.75%</td><td class="num">(Redressed ≤30d ÷ (Appeals BF + Filed)) × 100</td></tr>
            <tr><td class="sticky-col">Efficiency (45%)</td><td class="num-col">3</td><td>% Resolution of Corruption Category Grievances</td><td>Positive</td><td class="num-col">6.75%</td><td class="num">(Resolved ÷ (BF + Receipts)) × 100</td></tr>
            <tr><td class="sticky-col">Efficiency (45%)</td><td class="num-col">4</td><td>Average Resolution Time</td><td>Negative</td><td class="num-col">4.50%</td><td class="num">1 − (Avg Days ÷ 21), floor 0</td></tr>
            <tr><td class="sticky-col">Efficiency (45%)</td><td class="num-col">5</td><td>% GROs with &gt;100 Grievances Pending &gt;21 Days</td><td>Negative</td><td class="num-col">6.75%</td><td class="num">100 − ((GROs &gt;100 &gt;21d ÷ Mapped GROs) × 100)</td></tr>
            <tr><td class="sticky-col">Feedback (30%)</td><td class="num-col">6</td><td>% of Appeals Filed</td><td>Negative</td><td class="num-col">15.00%</td><td class="num">100 − ((Appeals Filed ÷ Resolved Deduped) × 100)</td></tr>
            <tr><td class="sticky-col">Feedback (30%)</td><td class="num-col">7</td><td>% Resolution with "Satisfied" Remarks (Online in Jul 2026)</td><td>Positive</td><td class="num-col">15.00%</td><td class="num">(Satisfied Feedback ÷ Total Feedback) × 100</td></tr>
            <tr><td class="sticky-col">Domain (15%)</td><td class="num-col">8</td><td>% Resolution of "Urgent" Complaints</td><td>Positive</td><td class="num-col">9.00%</td><td class="num">(Urgent Resolved ÷ (Urgent BF + Receipts)) × 100</td></tr>
            <tr><td class="sticky-col">Domain (15%)</td><td class="num-col">9</td><td>Adequacy of Categorisation (% in "Others")</td><td>Negative</td><td class="num-col">6.00%</td><td class="num">100 − ((Others ÷ Receipts) × 100)</td></tr>
            <tr><td class="sticky-col">Org Commitment (10%)</td><td class="num-col">10</td><td>Ratio of Grievances Received vis-à-vis GROs</td><td>Negative</td><td class="num-col">3.00%</td><td class="num">Min–Max Normalized (Min 0.48, Max 151.88)</td></tr>
            <tr><td class="sticky-col">Org Commitment (10%)</td><td class="num-col">11</td><td>% of Active GROs (&gt;5 Logins)</td><td>Positive</td><td class="num-col">7.00%</td><td class="num">(Active GROs ÷ Mapped GROs) × 100</td></tr>
          </tbody>
        </table>
      </div>
      <div class="source-note"><span>${SOURCE_CITATION} (Chapter 3.1, Pages 4–6)</span></div>
    </section>
  `;

  return renderShell({
    title: 'Methodology & Caveats',
    description: 'Complete GRAI formula table, 21-day mandate, February 2026 normalization removal, and July 2026 online-only feedback notes from DARPG Report No. 51.',
    activeNav: 'methodology',
    bodyHtml: body,
    canonicalPath: '/methodology/',
    accent: 'violet'
  });
}

function buildFutureModulesPage() {
  const modules = [
    {
      name: 'Courts & Judicial Pendency (NJDG)',
      source: 'National Judicial Data Grid (eCourts)',
      desc: 'District and High Court case pendency timelines, disposal ratios, and age-wise backlog profiles across Indian states.'
    },
    {
      name: 'Parliament & Legislative Activity',
      source: 'Lok Sabha, Rajya Sabha & PRS Legislative Records',
      desc: 'Bill passage timelines, committee referrals, starred/unstarred questions, and session productivity indicators.'
    },
    {
      name: 'Right to Information (RTI) Disclosures',
      source: 'Central Information Commission (CIC) Annual Reports',
      desc: 'Ministry-wise RTI request volumes, rejection rates by exemption section, and second-appeal disposal timelines.'
    },
    {
      name: 'Flagship Public Schemes Delivery',
      source: 'Public MIS Dashboards (PMAY, MGNREGA, PDS, Jal Jeevan)',
      desc: 'Sanction-to-disbursal lag tracking and state-wise completion metrics linked to citizen grievance clusters.'
    }
  ];

  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <span class="meta-line"><a href="/methodology/" data-i18n="nav.methodology">Methodology</a></span>
    </div>
    <section class="section-first">
      <div class="meta-line"><span class="tone-violet">Expandable Civic-Data Architecture</span><span class="meta-sep">·</span><span>Roadmap</span></div>
      <h1 class="section-title" style="margin-top:6px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="futurePage.title">Future Modules</h1>
      <p class="section-desc" data-i18n="futurePage.subtitle">Public Accountability Hub is built as a modular static data archive. Each month's DARPG CPGRAMS release drops cleanly into the JSON pipeline, and additional public-interest institutional trackers below are scheduled as upcoming modules.</p>
    </section>

    <section class="section">
      <div class="grid-2">
        ${modules.map((mod) => `
          <div class="card">
            <div class="meta-line">
              <span class="tone-violet" style="font-weight:600;">Coming Soon</span>
              <span class="meta-sep">·</span>
              <span>Planned Source: ${esc(mod.source)}</span>
            </div>
            <h2 style="margin:8px 0 8px;font-family:var(--font-display);font-size:1.2rem;">${esc(mod.name)}</h2>
            <p style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${esc(mod.desc)}</p>
          </div>
        `).join('')}
      </div>
      <div class="info-box" style="margin-top:24px;">
        <strong>Automated Split-JSON Architecture:</strong> Live today is <strong>CPGRAMS Central Ministries (Report No. 51 — July 2026)</strong>, alongside ready-to-sync modules for <a href="/india-map/">States &amp; India Map</a> and <a href="/rti-funds/">RTI &amp; Public Funds</a>. Adding historical or upcoming monthly reports requires only dropping verified JSON into <code>data/central/</code>, <code>data/states/</code>, or <code>data/rti/</code> — automated via GitHub Actions and indexed in <code>data/manifest.json</code>.
      </div>
    </section>
  `;

  return renderShell({
    title: 'Future Modules',
    description: 'Upcoming public-interest data modules planned for Public Accountability Hub: Courts/NJDG, Parliament, RTI, and Flagship Schemes.',
    activeNav: 'future',
    bodyHtml: body,
    canonicalPath: '/future/',
    accent: 'violet'
  });
}

function buildIndiaMapPage() {
  const m = enDict.indiaMap;
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <span class="meta-line"><a href="/rti-funds/" data-i18n="nav.rtiFunds">RTI &amp; Public Funds</a><span class="meta-sep">·</span><a href="/leaderboard/" data-i18n="nav.leaderboard">Leaderboard</a></span>
    </div>

    <section class="section-first" id="india-map-root">
      <div class="page-head-row">
        <div>
          <div class="meta-line">
            <span class="tone-cyan" data-i18n="indiaMap.kicker">${esc(m.kicker)}</span>
            <span class="meta-sep">·</span>
            <span>28 States &amp; 8 UTs</span>
          </div>
          <h1 class="section-title" style="margin-top:8px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="indiaMap.title">${esc(m.title)}</h1>
        </div>
        <div class="month-selector-wrap" aria-label="Select State Report Period">
          <span class="month-selector-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </span>
          <select id="map-period-select" class="month-select" aria-label="Select DARPG State/UT Report Period" disabled>
            <option value="/data/states/placeholder.json">${esc(m.periodAwaiting)}</option>
          </select>
        </div>
      </div>
      <p class="section-desc" data-i18n="indiaMap.subtitle">${esc(m.subtitle)}</p>

      <div id="india-map-awaiting-banner" class="notice-box" style="margin-top:16px;">
        <strong data-i18n="indiaMap.awaitingBannerTitle">${esc(m.awaitingBannerTitle)}</strong><br />
        <span data-i18n="indiaMap.awaitingBannerDesc">${esc(m.awaitingBannerDesc)}</span>
      </div>

      <div class="india-map-toolbar" style="margin-top:20px;">
        <div class="map-metric-pills" role="group" aria-label="Select State Metric">
          <button type="button" class="map-pill-btn active" data-map-metric="received" aria-pressed="true">
            <span class="map-pill-dot" aria-hidden="true"></span>
            <span data-i18n="indiaMap.metricReceived">${esc(m.metricReceived)}</span>
          </button>
          <button type="button" class="map-pill-btn" data-map-metric="disposed" aria-pressed="false">
            <span class="map-pill-dot" aria-hidden="true"></span>
            <span data-i18n="indiaMap.metricDisposed">${esc(m.metricDisposed)}</span>
          </button>
          <button type="button" class="map-pill-btn" data-map-metric="pending" aria-pressed="false">
            <span class="map-pill-dot" aria-hidden="true"></span>
            <span data-i18n="indiaMap.metricPending">${esc(m.metricPending)}</span>
          </button>
        </div>

        <div class="map-quick-select-wrap">
          <label for="india-map-select" class="map-quick-label" data-i18n="indiaMap.quickSelectLabel">${esc(m.quickSelectLabel)}</label>
          <select id="india-map-select" class="map-quick-select" aria-label="Jump to State or Union Territory">
            <option value="">${esc(m.quickSelectPlaceholder)}</option>
          </select>
        </div>
      </div>

      <div class="india-map-card">
        <div class="india-map-stage-wrap">
          <div class="india-map-zoom-controls" aria-label="Map zoom controls">
            <button type="button" id="map-zoom-in" class="map-zoom-btn" aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" id="map-zoom-out" class="map-zoom-btn" aria-label="Zoom out" title="Zoom out">−</button>
            <span id="map-zoom-readout" class="map-zoom-readout">100%</span>
            <button type="button" id="map-zoom-reset" class="map-zoom-btn" disabled data-i18n="indiaMap.resetView">${esc(m.resetView)}</button>
          </div>
          <div id="india-map-stage" class="india-map-stage">
            <div class="india-map-loading">Loading India vector boundaries...</div>
          </div>
          <div id="india-map-tooltip" class="india-map-tooltip" role="status" aria-live="polite"></div>
        </div>

        <div class="india-map-legend">
          <div class="india-map-legend-left">
            <span data-i18n="indiaMap.legendActiveMetric">${esc(m.legendActiveMetric)}</span>
            <strong id="map-legend-metric" style="color:var(--orange);" data-i18n="indiaMap.metricReceived">${esc(m.metricReceived)}</strong>
            <span class="meta-sep">·</span>
            <span id="map-legend-scale" data-i18n="indiaMap.legendAwaitingScale">${esc(m.legendAwaitingScale)}</span>
          </div>
          <span data-i18n="indiaMap.tapHint">${esc(m.tapHint)}</span>
        </div>

        <div class="source-note">
          <span data-i18n="indiaMap.sourceNote">${esc(m.sourceNote)}</span>
        </div>
      </div>
    </section>

    <!-- State Scorecard Bottom Sheet / Drawer -->
    <div id="state-scorecard-backdrop" class="state-drawer-backdrop"></div>
    <aside id="state-scorecard-drawer" class="state-scorecard-drawer" role="dialog" aria-modal="false" aria-hidden="true" aria-labelledby="state-drawer-title">
      <div class="state-drawer-handle" aria-hidden="true"></div>
      <div class="state-drawer-head">
        <div>
          <h2 id="state-drawer-title" class="state-drawer-title">—</h2>
          <div id="state-drawer-meta" class="state-drawer-meta"></div>
          <div id="state-drawer-status" class="state-drawer-status is-awaiting" data-i18n="indiaMap.awaitingShort">${esc(m.awaitingShort)}</div>
        </div>
        <button id="state-drawer-close" type="button" class="state-drawer-close" aria-label="Close scorecard">&times;</button>
      </div>

      <div class="state-metrics-grid">
        <div id="state-tile-received" class="state-metric-tile is-active-metric">
          <div class="state-metric-label" data-i18n="indiaMap.metricReceived">${esc(m.metricReceived)}</div>
          <div id="state-val-received" class="state-metric-val tone-orange">—</div>
        </div>
        <div id="state-tile-disposed" class="state-metric-tile">
          <div class="state-metric-label" data-i18n="indiaMap.metricDisposed">${esc(m.metricDisposed)}</div>
          <div id="state-val-disposed" class="state-metric-val tone-good">—</div>
        </div>
        <div id="state-tile-pending" class="state-metric-tile">
          <div class="state-metric-label" data-i18n="indiaMap.metricPending">${esc(m.metricPending)}</div>
          <div id="state-val-pending" class="state-metric-val tone-warn">—</div>
        </div>
        <div class="state-metric-tile">
          <div class="state-metric-label" data-i18n="indiaMap.metricDisposalRate">${esc(m.metricDisposalRate)}</div>
          <div id="state-val-rate" class="state-metric-val tone-cyan">—</div>
        </div>
      </div>

      <div id="state-drawer-awaiting" class="info-box" style="margin-top:14px;font-size:0.82rem;" data-i18n="indiaMap.drawerAwaitingNote">
        ${esc(m.drawerAwaitingNote)}
      </div>

      <div class="state-drawer-actions">
        <div id="state-drawer-source" class="state-drawer-source"></div>
        <button id="state-download-png" type="button" class="btn btn-primary btn-sm">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span data-i18n="indiaMap.downloadPng">${esc(m.downloadPng)}</span>
        </button>
      </div>
    </aside>
  `;

  return renderShell({
    title: 'States & India Map',
    description: 'Interactive d3-geo vector map of India (28 States and 8 Union Territories including complete Jammu & Kashmir and Ladakh boundaries) for DARPG CPGRAMS State/UT accountability tracking.',
    activeNav: 'india-map',
    bodyHtml: body,
    includeIndiaMapJs: true,
    canonicalPath: '/india-map/',
    accent: 'cyan'
  });
}

function buildRtiFundsPage() {
  const r = enDict.rtiPage;
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link" data-i18n="actions.backToHub">← Back to Hub</a>
      <span class="meta-line"><a href="/india-map/" data-i18n="nav.indiaMap">States &amp; India Map</a><span class="meta-sep">·</span><a href="/methodology/" data-i18n="nav.methodology">Methodology</a></span>
    </div>

    <section class="section-first" id="rti-funds-root">
      <div class="page-head-row">
        <div>
          <div class="meta-line">
            <span class="tone-good" data-i18n="rtiPage.kicker">${esc(r.kicker)}</span>
            <span class="meta-sep">·</span>
            <span>CIC &amp; MoSPI</span>
          </div>
          <h1 class="section-title" style="margin-top:8px;font-size:clamp(1.6rem,3vw,2.25rem);" data-i18n="rtiPage.title">${esc(r.title)}</h1>
        </div>
        <div class="month-selector-wrap" aria-label="Select RTI & Public Funds Dataset Release">
          <span class="month-selector-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </span>
          <select id="rti-period-select" class="month-select" aria-label="Select RTI & Public Funds Dataset Release" disabled>
            <option value="/data/rti/placeholder.json">${esc(r.periodAwaiting)}</option>
          </select>
        </div>
      </div>
      <p class="section-desc" data-i18n="rtiPage.subtitle">${esc(r.subtitle)}</p>

      <div id="rti-status-banner" class="notice-box" style="margin-top:16px;">
        <strong data-i18n="rtiPage.statusBannerTitle">${esc(r.statusBannerTitle)}</strong><br />
        <span data-i18n="rtiPage.statusBannerDesc">${esc(r.statusBannerDesc)}</span>
      </div>

      <div style="margin-top:20px;">
        <div class="segmented" role="group" aria-label="RTI and Public Funds Sub-Modules">
          <button type="button" class="seg-btn active" data-rti-tab="cic" aria-pressed="true" data-i18n="rtiPage.tabCic">${esc(r.tabCic)}</button>
          <button type="button" class="seg-btn" data-rti-tab="mplads" aria-pressed="false" data-i18n="rtiPage.tabMplads">${esc(r.tabMplads)}</button>
        </div>
      </div>

      <!-- CIC RTI Disclosures Panel -->
      <div data-rti-panel="cic" style="margin-top:20px;">
        <div class="card">
          <div class="meta-line">
            <span class="tone-good" style="font-weight:600;" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</span>
            <span class="meta-sep">·</span>
            <span>Central Information Commission (cic.gov.in)</span>
          </div>
          <h2 style="margin:8px 0 6px;font-family:var(--font-display);font-size:1.3rem;" data-i18n="rtiPage.cicTitle">${esc(r.cicTitle)}</h2>
          <p style="margin:0 0 18px;color:var(--ink-secondary);font-size:0.88rem;" data-i18n="rtiPage.cicDesc">${esc(r.cicDesc)}</p>

          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiRtiReceived">${esc(r.kpiRtiReceived)}</div>
              <div id="rti-kpi-received" class="kpi-val tone-good">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiRtiDisposed">${esc(r.kpiRtiDisposed)}</div>
              <div id="rti-kpi-disposed" class="kpi-val">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiRtiRejection">${esc(r.kpiRtiRejection)}</div>
              <div id="rti-kpi-rejection" class="kpi-val tone-warn">—</div>
              <div class="kpi-sub">Section 8 / 9 Exemptions</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiRtiPending">${esc(r.kpiRtiPending)}</div>
              <div id="rti-kpi-pending" class="kpi-val tone-cyan">—</div>
              <div class="kpi-sub">Central Information Commission</div>
            </div>
          </div>

          <h3 style="margin:22px 0 10px;font-size:1rem;font-weight:700;" data-i18n="rtiPage.cicTableTitle">${esc(r.cicTableTitle)}</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="sticky-col" data-i18n="rtiPage.cicColAuthority">${esc(r.cicColAuthority)}</th>
                  <th class="num-col" data-i18n="rtiPage.cicColReceived">${esc(r.cicColReceived)}</th>
                  <th class="num-col" data-i18n="rtiPage.cicColDisposed">${esc(r.cicColDisposed)}</th>
                  <th class="num-col" data-i18n="rtiPage.cicColRejected">${esc(r.cicColRejected)}</th>
                  <th class="num-col" data-i18n="rtiPage.cicColAppeals">${esc(r.cicColAppeals)}</th>
                </tr>
              </thead>
              <tbody id="rti-cic-tbody">
                <tr>
                  <td colspan="5" style="padding:26px;text-align:center;color:var(--ink-muted);" data-i18n="rtiPage.cicEmptyRow">${esc(r.cicEmptyRow)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- MPLADS Public Funds Panel -->
      <div data-rti-panel="mplads" style="margin-top:20px;display:none;">
        <div class="card">
          <div class="meta-line">
            <span class="tone-good" style="font-weight:600;" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</span>
            <span class="meta-sep">·</span>
            <span>MoSPI MPLADS Portal (mplads.gov.in)</span>
          </div>
          <h2 style="margin:8px 0 6px;font-family:var(--font-display);font-size:1.3rem;" data-i18n="rtiPage.mpladsTitle">${esc(r.mpladsTitle)}</h2>
          <p style="margin:0 0 18px;color:var(--ink-secondary);font-size:0.88rem;" data-i18n="rtiPage.mpladsDesc">${esc(r.mpladsDesc)}</p>

          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiFundsAllocated">${esc(r.kpiFundsAllocated)}</div>
              <div id="mplads-kpi-allocated" class="kpi-val tone-good">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiFundsReleased">${esc(r.kpiFundsReleased)}</div>
              <div id="mplads-kpi-released" class="kpi-val">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiExpenditure">${esc(r.kpiExpenditure)}</div>
              <div id="mplads-kpi-expenditure" class="kpi-val tone-orange">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label" data-i18n="rtiPage.kpiUtilization">${esc(r.kpiUtilization)}</div>
              <div id="mplads-kpi-utilization" class="kpi-val tone-cyan">—</div>
              <div class="kpi-sub" data-i18n="rtiPage.awaitingShort">${esc(r.awaitingShort)}</div>
            </div>
          </div>

          <h3 style="margin:22px 0 10px;font-size:1rem;font-weight:700;" data-i18n="rtiPage.mpladsTableTitle">${esc(r.mpladsTableTitle)}</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="sticky-col" data-i18n="rtiPage.mpladsColState">${esc(r.mpladsColState)}</th>
                  <th class="num-col" data-i18n="rtiPage.mpladsColAllocated">${esc(r.mpladsColAllocated)}</th>
                  <th class="num-col" data-i18n="rtiPage.mpladsColReleased">${esc(r.mpladsColReleased)}</th>
                  <th class="num-col" data-i18n="rtiPage.mpladsColSpent">${esc(r.mpladsColSpent)}</th>
                  <th class="num-col" data-i18n="rtiPage.mpladsColUtil">${esc(r.mpladsColUtil)}</th>
                </tr>
              </thead>
              <tbody id="rti-mplads-tbody">
                <tr>
                  <td colspan="5" style="padding:26px;text-align:center;color:var(--ink-muted);" data-i18n="rtiPage.mpladsEmptyRow">${esc(r.mpladsEmptyRow)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="info-box" style="margin-top:22px;">
        <strong data-i18n="rtiPage.pipelineTitle">${esc(r.pipelineTitle)}</strong><br />
        <span data-i18n="rtiPage.pipelineDesc">${esc(r.pipelineDesc)}</span>
      </div>

      <div class="portal-grid" style="margin-top:18px;">
        <a class="portal-card" href="https://cic.gov.in/reports" target="_blank" rel="noopener noreferrer">
          <span class="portal-kicker">Central Information Commission</span>
          <span class="portal-title" data-i18n="rtiPage.portalCic">${esc(r.portalCic)}</span>
        </a>
        <a class="portal-card" href="https://mplads.gov.in" target="_blank" rel="noopener noreferrer">
          <span class="portal-kicker">Ministry of Statistics &amp; Programme Implementation</span>
          <span class="portal-title" data-i18n="rtiPage.portalMplads">${esc(r.portalMplads)}</span>
        </a>
        <a class="portal-card" href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer">
          <span class="portal-kicker">DARPG Grievance Portal</span>
          <span class="portal-title" data-i18n="rtiPage.portalDarpg">${esc(r.portalDarpg)}</span>
        </a>
      </div>
    </section>
  `;

  return renderShell({
    title: 'RTI & Public Funds',
    description: 'Structured accountability dashboard ready for verified Central Information Commission (CIC) RTI disclosures and MoSPI MPLADS public fund utilization datasets.',
    activeNav: 'rti-funds',
    bodyHtml: body,
    includeRtiJs: true,
    canonicalPath: '/rti-funds/',
    accent: 'emerald'
  });
}

function buildPolicyPage(slug, title, bodyInner) {
  const body = `
    <div class="subpage-bar">
      <a href="/" class="back-link">← Back to Hub</a>
      <span class="meta-line"><a href="/methodology/">Methodology →</a></span>
    </div>
    <section class="section-first prose">
      <div class="meta-line"><span class="tone-violet">Public Accountability Hub</span><span class="meta-sep">·</span><span>Governance &amp; Transparency</span></div>
      <h1 class="section-title" style="margin-top:8px;font-size:clamp(1.6rem,3vw,2.25rem);">${esc(title)}</h1>
      ${bodyInner}
      <div class="source-note" style="margin-top:28px;"><span>${SOURCE_CITATION}</span></div>
    </section>
  `;
  return renderShell({
    title,
    description: `${title} — Public Accountability Hub independent public-interest data project.`,
    activeNav: '',
    bodyHtml: body,
    canonicalPath: `/${slug}/`,
    accent: 'violet'
  });
}

// 5. Execute Static Build into dist/
fs.rmSync(DIST_DIR, { recursive: true, force: true });
ensureDir(DIST_DIR);

// Copy static CSS, JS & SVG favicon (both /assets/favicon.svg and root /favicon.svg)
fs.cpSync(STATIC_DIR, path.join(DIST_DIR, 'assets'), { recursive: true });
if (fs.existsSync(path.join(STATIC_DIR, 'favicon.svg'))) {
  fs.copyFileSync(path.join(STATIC_DIR, 'favicon.svg'), path.join(DIST_DIR, 'favicon.svg'));
}
// Bundle tree-shaken d3-geo + topojson-client India Map script ONLY for /india-map/
await esbuild.build({
  entryPoints: [path.join(__dirname, 'src/india-map.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  outfile: path.join(DIST_DIR, 'assets/js/india-map.js')
});
// Keep source data/manifest.json synced with discovered split-JSON datasets before copying into dist/
fs.writeFileSync(path.join(DATA_DIR, 'manifest.json'), JSON.stringify(siteManifest, null, 2) + '\n', 'utf8');

// Copy raw JSON data for openness, manifest & i18n
fs.cpSync(DATA_DIR, path.join(DIST_DIR, 'data'), { recursive: true });

// Write multi-month manifest + modular lazy-loaded JSON bundles + per-month compiled bundles
writeFile('data/manifest.json', JSON.stringify(siteManifest, null, 2));
writeFile('data/months-index.json', JSON.stringify({
  latestMonth: monthData.month,
  latestLabel: monthData.label,
  trendRange: trendRangeText,
  years: centralYears,
  months: monthsManifest
}, null, 2));

// Lightweight search index (~9 KB) lazy-loaded ONLY when user interacts with Home search bar
writeFile('data/search-index.json', JSON.stringify(
  compiledMinistries.map((m) => ({
    slug: m.slug,
    name: m.name,
    shortCode: m.shortCode,
    group: m.group,
    graiRank: m.graiRank,
    graiScore: m.graiScore,
    avgDisposalDays: m.indicators.avgDisposalDays
  }))
));

// Dedicated Trends & Friction module bundle (lazy-loaded ONLY on /trends/)
writeFile('data/modules/cpgrams-trends.json', JSON.stringify({
  source: ACTIVE_SOURCE_CITATION,
  month: monthData.month,
  label: monthData.label,
  reportNumber: monthData.reportNumber || null,
  national: monthData.national,
  series: seriesData,
  categories: categoriesData
}));

for (const mFile of loadedMonths) {
  const bundle = JSON.stringify({
    source: mFile.source ? `Source: ${mFile.source}` : SOURCE_CITATION,
    month: mFile.month,
    label: mFile.label,
    reportNumber: mFile.reportNumber || null,
    national: mFile.national,
    ministries: compiledByMonth[mFile.month],
    series: seriesData,
    categories: categoriesData,
    monthsManifest
  });
  writeFile(`data/compiled-${mFile.month}.json`, bundle);
  if (mFile.month === monthData.month) {
    writeFile('data/compiled-latest.json', bundle);
  }
}

// Generate all HTML pages
writeFile('index.html', buildHomePage());
writeFile('leaderboard/index.html', buildLeaderboardPage());
writeFile('compare/index.html', buildComparePage());
writeFile('trends/index.html', buildTrendsPage());
writeFile('india-map/index.html', buildIndiaMapPage());
writeFile('rti-funds/index.html', buildRtiFundsPage());
writeFile('methodology/index.html', buildMethodologyPage());
writeFile('future/index.html', buildFutureModulesPage());

for (const m of compiledMinistries) {
  writeFile(`ministry/${m.slug}/index.html`, buildMinistryDetailPage(m));
}

// Policy pages (About, Privacy, Corrections, Contact)
writeFile('about/index.html', buildPolicyPage('about', 'About Public Accountability Hub', `
  <p><strong>Public Accountability Hub</strong> is an independent, non-partisan public-interest data publication dedicated to making official Indian government performance reports readable, searchable, and verifiable for citizens, journalists, educators, and policy researchers.</p>
  <h2>Editorial Neutrality Standard</h2>
  <p>We present official figures exactly as published in public government releases, using strictly factual, neutral terminology (such as <em>"Highest Pending"</em> or <em>"Longest Average Closing Time"</em>). We never assign arbitrary grades, never use partisan language, and never display official Government of India emblems or seals.</p>
  <h2>Primary Data Source</h2>
  <p>All figures currently published on this portal are extracted directly from the public <strong>DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51)</strong> issued by the Department of Administrative Reforms and Public Grievances.</p>
`));

writeFile('privacy/index.html', buildPolicyPage('privacy', 'Privacy Policy', `
  <p>Public Accountability Hub is a 100% static website designed with privacy by default.</p>
  <h2>Data We Do Not Collect</h2>
  <ul>
    <li>We do not require user accounts, logins, or personal details to browse, search, compare, or download datasets.</li>
    <li>Queries typed into the <em>Ask Data Guide</em> tool are processed locally inside your browser against static JSON files and are not transmitted to external servers in v1.</li>
  </ul>
  <h2>Local Browser Storage &amp; Advertising Disclosure</h2>
  <p>We store a single local browser preference (<code>pah_lang</code>) to remember your chosen interface language (English or Hindi). If third-party advertising networks (such as Google AdSense) are enabled in the future to support open hosting costs, those providers may use standard cookies subject to user consent notices.</p>
`));

writeFile('corrections/index.html', buildPolicyPage('corrections', 'Corrections & Data Verification Policy', `
  <p>Data accuracy is the foundation of civic journalism. Every number on Public Accountability Hub is cross-checked programmatically against the official PDF tables before publication.</p>
  <h2>How Missing or Caveated Official Data Is Handled</h2>
  <p>Whenever a cell is blank, shaded, or marked as not applicable in the source DARPG report (for instance, ministries receiving zero online feedback in July 2026, or ministries with average closing times exceeding 21 days), we explicitly label it <strong>"Data not published / N/A"</strong> or include the official DARPG footnote. We never invent or extrapolate missing values.</p>
  <h2>Report a Discrepancy</h2>
  <p>If you spot a transcription error or discrepancy against DARPG Report No. 51, please report the exact page number, ministry name, and figure via our <a href="/contact/">Contact page</a>. Verified corrections are logged transparently with revision dates.</p>
`));

writeFile('contact/index.html', buildPolicyPage('contact', 'Contact & Data Inquiries', `
  <p>Public Accountability Hub welcomes error reports, open-data suggestions, media inquiries, and contributions toward upcoming Indian language translations (Hindi refinement, Tamil, Bengali, Marathi, Telugu, Gujarati, and Kannada).</p>
  <div class="info-box" style="margin:18px 0;">
    <strong>Important Notice for Citizens Seeking Grievance Redressal:</strong><br/>
    Public Accountability Hub is an <strong>independent data project</strong> and cannot register, forward, or resolve government grievances. To file or track an official public grievance, please visit the Government of India's official CPGRAMS portal at <a href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer">pgportal.gov.in</a>.
  </div>
  <h2>Editorial &amp; Corrections Desk</h2>
  <p>For dataset corrections, citation verification, or research collaborations, reference the exact DARPG Monthly Report number and table section in your correspondence.</p>
`));

// Netlify-ready static headers, robots.txt & sitemap.xml
writeFile('_headers', `/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  Cache-Control: public, max-age=3600

/data/*
  Cache-Control: public, max-age=3600
`);

const BUILD_DATE = new Date().toISOString().slice(0, 10);

writeFile('robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

const allRoutes = [
  '/', '/leaderboard/', '/compare/', '/trends/', '/india-map/', '/rti-funds/', '/methodology/', '/future/',
  '/about/', '/privacy/', '/corrections/', '/contact/',
  ...compiledMinistries.map((m) => `/ministry/${m.slug}/`)
];

writeFile('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map((r) => {
  const priority = r === '/' ? '1.0' : (['/leaderboard/', '/compare/', '/trends/', '/india-map/', '/rti-funds/', '/methodology/'].includes(r) ? '0.9' : (r.startsWith('/ministry/') ? '0.8' : '0.6'));
  const changefreq = (r === '/' || r.startsWith('/ministry/') || ['/leaderboard/', '/compare/', '/trends/', '/india-map/', '/rti-funds/'].includes(r)) ? 'monthly' : 'yearly';
  return `  <url>\n    <loc>${SITE_URL}${r}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n')}
</urlset>
`);

console.log(`✓ Static site built successfully into dist/ (${allRoutes.length} static HTML pages + JSON data + SEO sitemap.xml & robots.txt for ${SITE_URL}).`);
