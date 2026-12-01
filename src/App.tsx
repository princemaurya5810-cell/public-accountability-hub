import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AppView,
  CategoriesData,
  CentralPeriodDataset,
  CompiledMinistry,
  Institution,
  LangCode,
  ManifestData,
  ProblemTagId,
  SeriesData,
} from './types/data';
import { getDict } from './i18n/translations';
import {
  compileMinistries,
  findPreviousPeriodEntry,
  loadCategories,
  loadCentralPeriod,
  loadInstitutions,
  loadManifest,
  loadSeries,
} from './lib/dataStore';
import { updateDynamicSeo } from './lib/seo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AskDataGuide } from './components/AskDataGuide';
import { Toast } from './components/Toast';
import { OverviewView } from './views/OverviewView';

// Code-split heavy secondary views via React.lazy so initial mobile bundle stays lean
const LeaderboardView = React.lazy(() =>
  import('./views/LeaderboardView').then((m) => ({ default: m.LeaderboardView }))
);
const CompareView = React.lazy(() =>
  import('./views/CompareView').then((m) => ({ default: m.CompareView }))
);
const MinistryDetailView = React.lazy(() =>
  import('./views/MinistryDetailView').then((m) => ({ default: m.MinistryDetailView }))
);
const TrendsView = React.lazy(() =>
  import('./views/TrendsView').then((m) => ({ default: m.TrendsView }))
);
const IndiaMapView = React.lazy(() =>
  import('./views/IndiaMapView').then((m) => ({ default: m.IndiaMapView }))
);
const RtiFundsView = React.lazy(() =>
  import('./views/RtiFundsView').then((m) => ({ default: m.RtiFundsView }))
);
const MethodologyView = React.lazy(() =>
  import('./views/MethodologyView').then((m) => ({ default: m.MethodologyView }))
);

interface RouteState {
  view: AppView;
  slug: string;
  m1: string;
  m2: string;
  period: string;
  problemTag: ProblemTagId;
}

function parseUrlRoute(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  let view: AppView = (params.get('view') as AppView) || 'overview';
  let slug = params.get('slug') || '';

  // Graceful support for legacy clean pathnames as well as query-parameter deep links
  if (!params.get('view')) {
    if (path === '/leaderboard') view = 'leaderboard';
    else if (path === '/compare') view = 'compare';
    else if (path === '/trends') view = 'trends';
    else if (path === '/india-map' || path === '/map') view = 'map';
    else if (path === '/rti-funds' || path === '/rti') view = 'rti';
    else if (path === '/methodology') view = 'methodology';
    else if (path.startsWith('/ministry/')) {
      view = 'ministry';
      slug = decodeURIComponent(path.replace('/ministry/', ''));
    }
  }

  return {
    view,
    slug,
    m1: params.get('m1') || 'department-of-posts',
    m2: params.get('m2') || 'ministry-of-railways',
    period: params.get('period') || '2026-07',
    problemTag: (params.get('problem') as ProblemTagId) || 'all',
  };
}

function getInitialLang(): LangCode {
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get('lang');
  if (qLang === 'hi' || qLang === 'en') return qLang;
  try {
    const saved = window.localStorage.getItem('pah_lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(getInitialLang);
  const [route, setRoute] = useState<RouteState>(parseUrlRoute);

  const [manifest, setManifest] = useState<ManifestData | null>(null);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [currentPeriodData, setCurrentPeriodData] = useState<CentralPeriodDataset | null>(null);
  const [previousPeriodData, setPreviousPeriodData] = useState<CentralPeriodDataset | null>(null);
  const [seriesData, setSeriesData] = useState<SeriesData | null>(null);
  const [categoriesData, setCategoriesData] = useState<CategoriesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [guideOpen, setGuideOpen] = useState(false);
  const [guideSeed, setGuideSeed] = useState<string | undefined>(undefined);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = useMemo(() => getDict(lang), [lang]);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Sync URL query params without reloading
  const syncUrl = useCallback(
    (nextRoute: RouteState, nextLang: LangCode, replace = false) => {
      const params = new URLSearchParams();
      if (nextRoute.view !== 'overview') params.set('view', nextRoute.view);
      if (nextRoute.view === 'ministry' && nextRoute.slug) params.set('slug', nextRoute.slug);
      if (nextRoute.view === 'compare') {
        params.set('m1', nextRoute.m1);
        params.set('m2', nextRoute.m2);
      }
      if (nextRoute.period && nextRoute.period !== '2026-07') {
        params.set('period', nextRoute.period);
      }
      if (nextRoute.view === 'leaderboard' && nextRoute.problemTag !== 'all') {
        params.set('problem', nextRoute.problemTag);
      }
      if (nextLang === 'hi') params.set('lang', 'hi');

      const qs = params.toString();
      const target = qs ? `/?${qs}` : '/';
      if (replace) {
        window.history.replaceState(null, '', target);
      } else {
        window.history.pushState(null, '', target);
      }
    },
    []
  );

  // Listen to browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseUrlRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Load Manifest + Core Active Period + Series/Categories once
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);

    loadManifest()
      .then(async (mData) => {
        if (!active) return;
        setManifest(mData);

        const central = mData.modules.central;
        const selectedEntry =
          central.periods.find((p) => p.period === route.period) || central.periods[0];
        const prevEntry = findPreviousPeriodEntry(central.periods, selectedEntry.period);

        const [instList, periodJson, prevJson, sData, cData] = await Promise.all([
          loadInstitutions(central.institutionsFile),
          loadCentralPeriod(selectedEntry.file),
          prevEntry ? loadCentralPeriod(prevEntry.file) : Promise.resolve(null),
          loadSeries(central.seriesFile),
          loadCategories(central.categoriesFile),
        ]);

        if (!active) return;
        setInstitutions(instList);
        setCurrentPeriodData(periodJson);
        setPreviousPeriodData(prevJson);
        setSeriesData(sData);
        setCategoriesData(cData);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Failed to load official data files.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [route.period]);

  const compiledMinistries: CompiledMinistry[] = useMemo(() => {
    if (!currentPeriodData || institutions.length === 0) return [];
    return compileMinistries(
      institutions,
      currentPeriodData,
      previousPeriodData,
      seriesData,
      categoriesData
    );
  }, [institutions, currentPeriodData, previousPeriodData, seriesData, categoriesData]);

  const activeMinistry = useMemo(
    () => compiledMinistries.find((m) => m.slug === route.slug) || compiledMinistries[0] || null,
    [compiledMinistries, route.slug]
  );

  const comparePair: [CompiledMinistry | null, CompiledMinistry | null] = useMemo(
    () => [
      compiledMinistries.find((m) => m.slug === route.m1) || null,
      compiledMinistries.find((m) => m.slug === route.m2) || null,
    ],
    [compiledMinistries, route.m1, route.m2]
  );

  // Dynamic SEO updates on every view / ministry / language switch
  useEffect(() => {
    updateDynamicSeo({
      view: route.view,
      lang,
      periodLabel: currentPeriodData?.label || 'July 2026',
      activeMinistry: route.view === 'ministry' ? activeMinistry : null,
      comparePair: route.view === 'compare' ? comparePair : undefined,
    });
  }, [route.view, lang, currentPeriodData?.label, activeMinistry, comparePair]);

  const handleToggleLang = useCallback(
    (next: LangCode) => {
      if (next === lang) return;
      setLang(next);
      try {
        window.localStorage.setItem('pah_lang', next);
      } catch {
        // ignore
      }
      syncUrl(route, next, true);
      notify(getDict(next).common.langSwitched);
    },
    [lang, route, syncUrl, notify]
  );

  const handleNavigate = useCallback(
    (
      nextView: AppView,
      opts?: {
        slug?: string;
        compareSlugs?: [string, string];
        problemTag?: ProblemTagId;
      }
    ) => {
      const nextRoute: RouteState = {
        ...route,
        view: nextView,
        slug: opts?.slug ?? route.slug,
        m1: opts?.compareSlugs?.[0] ?? route.m1,
        m2: opts?.compareSlugs?.[1] ?? route.m2,
        problemTag: opts?.problemTag ?? (nextView === 'leaderboard' ? route.problemTag : 'all'),
      };
      setRoute(nextRoute);
      syncUrl(nextRoute, lang);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route, lang, syncUrl]
  );

  const handlePeriodChange = useCallback(
    (nextPeriod: string) => {
      const nextRoute = { ...route, period: nextPeriod };
      setRoute(nextRoute);
      syncUrl(nextRoute, lang);
    },
    [route, lang, syncUrl]
  );

  const handleCompareMinistry = useCallback(
    (slug: string) => {
      const other = slug === 'ministry-of-railways' ? 'department-of-posts' : 'ministry-of-railways';
      handleNavigate('compare', { compareSlugs: [slug, other] });
    },
    [handleNavigate]
  );

  const periodLabel = currentPeriodData?.label || 'July 2026';
  const reportNumber = currentPeriodData?.reportNumber ?? 51;

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA]">
      <Navbar
        view={route.view}
        lang={lang}
        t={t}
        onNavigate={(v) => handleNavigate(v)}
        onToggleLang={handleToggleLang}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {loading ? (
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-12 text-center space-y-2">
            <p className="text-sm font-mono text-[#F59E0B]">{t.common.loadingView}</p>
            <p className="text-xs text-[#71717A]">{t.sourceCitation}</p>
          </div>
        ) : loadError || !manifest || !currentPeriodData || !seriesData || !categoriesData ? (
          <div className="rounded-lg bg-[#141417] border border-[#FB7185]/40 p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-[#FB7185]">
              {loadError || 'Unable to load verified dataset.'}
            </p>
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="rounded-lg bg-[#141417] border border-[#27272A] p-10 text-center text-sm font-mono text-[#A1A1AA]">
                {t.common.loadingView}
              </div>
            }
          >
            {route.view === 'overview' && (
              <OverviewView
                lang={lang}
                t={t}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                national={currentPeriodData.national}
                ministries={compiledMinistries}
                onNavigate={handleNavigate}
                onOpenGuide={(seed) => {
                  setGuideSeed(seed);
                  setGuideOpen(true);
                }}
                onNotify={notify}
              />
            )}

            {route.view === 'leaderboard' && (
              <LeaderboardView
                lang={lang}
                t={t}
                centralModule={manifest.modules.central}
                activePeriod={route.period}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                onPeriodChange={handlePeriodChange}
                ministries={compiledMinistries}
                initialProblemTag={route.problemTag}
                onSelectMinistry={(slug) => handleNavigate('ministry', { slug })}
                onCompareMinistry={handleCompareMinistry}
                onNotify={notify}
              />
            )}

            {route.view === 'compare' && (
              <CompareView
                lang={lang}
                t={t}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                ministries={compiledMinistries}
                firstSlug={route.m1}
                secondSlug={route.m2}
                onChangePair={(m1, m2) => {
                  const next = { ...route, m1, m2 };
                  setRoute(next);
                  syncUrl(next, lang, true);
                }}
                onSelectMinistry={(slug) => handleNavigate('ministry', { slug })}
                onNotify={notify}
              />
            )}

            {route.view === 'ministry' && activeMinistry && (
              <MinistryDetailView
                lang={lang}
                t={t}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                ministry={activeMinistry}
                onBack={() => handleNavigate('leaderboard')}
                onCompare={handleCompareMinistry}
                onNotify={notify}
              />
            )}

            {route.view === 'trends' && (
              <TrendsView
                lang={lang}
                t={t}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                national={currentPeriodData.national}
                series={seriesData}
                categories={categoriesData}
                ministries={compiledMinistries}
                onSelectMinistry={(slug) => handleNavigate('ministry', { slug })}
                onNotify={notify}
              />
            )}

            {route.view === 'map' && (
              <IndiaMapView
                lang={lang}
                t={t}
                series={seriesData}
                statesFile={manifest.modules.states.activeFile || '/data/states/placeholder.json'}
                topoFile={manifest.modules.states.topoFile || '/data/maps/india-states.topo.json'}
                onNotify={notify}
              />
            )}

            {route.view === 'rti' && (
              <RtiFundsView
                lang={lang}
                t={t}
                rtiFile={manifest.modules.rti.activeFile || '/data/rti/placeholder.json'}
                onNotify={notify}
              />
            )}

            {route.view === 'methodology' && (
              <MethodologyView
                lang={lang}
                t={t}
                periodLabel={periodLabel}
                reportNumber={reportNumber}
                onNotify={notify}
              />
            )}
          </Suspense>
        )}
      </main>

      <Footer lang={lang} t={t} onNavigate={(v) => handleNavigate(v)} />

      {manifest && currentPeriodData && (
        <AskDataGuide
          open={guideOpen}
          initialPrompt={guideSeed}
          onOpenChange={(open) => {
            setGuideOpen(open);
            if (!open) setGuideSeed(undefined);
          }}
          lang={lang}
          t={t}
          ministries={compiledMinistries}
          national={currentPeriodData.national}
          manifest={manifest}
          onNavigate={handleNavigate}
        />
      )}

      <Toast message={toastMsg} />
    </div>
  );
}
