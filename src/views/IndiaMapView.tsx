import React, { useEffect, useMemo, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { Image as ImageIcon, Minus, Plus, RotateCcw, X } from 'lucide-react';
import type { LangCode, SeriesData, StateRecord } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import {
  formatIndianNumber,
  loadIndiaTopoJson,
  loadStatesDataset,
  mergeStatesWithLiveUsers,
  normalizeStateSlug,
} from '../lib/dataStore';
import { getStateDisplayName } from '../i18n/glossary';
import { exportStateScorecardPng } from '../lib/pngExport';
import { TrustActions } from '../components/TrustActions';
import { DirectActionHub } from '../components/DirectActionHub';

type MapMetricMode = 'newUsers' | 'received' | 'disposed' | 'pending';

interface IndiaMapViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  series: SeriesData;
  statesFile: string;
  topoFile: string;
  onNotify: (msg: string) => void;
}

interface StateGeoProps {
  st_nm?: string;
  NAME_1?: string;
  name?: string;
  st_code?: string;
}

export const IndiaMapView: React.FC<IndiaMapViewProps> = ({
  lang,
  t,
  series,
  statesFile,
  topoFile,
  onNotify,
}) => {
  const [geoCollection, setGeoCollection] = useState<FeatureCollection<Geometry, StateGeoProps> | null>(null);
  const [statesMap, setStatesMap] = useState<Record<string, StateRecord>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Default layer: Live July 2026 State/UT New User Registrations (verified Report No. 51)
  const [metricMode, setMetricMode] = useState<MapMetricMode>('newUsers');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([loadIndiaTopoJson(topoFile), loadStatesDataset(statesFile)])
      .then(([topoRaw, statesRaw]) => {
        if (!active) return;
        const topo = topoRaw as Topology<{ states: GeometryCollection<StateGeoProps> }>;
        const objKey = Object.keys(topo.objects)[0] as keyof typeof topo.objects;
        const fc = feature(topo, topo.objects[objKey]) as FeatureCollection<Geometry, StateGeoProps>;
        setGeoCollection(fc);
        setStatesMap(mergeStatesWithLiveUsers(statesRaw, series));
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load India vector map');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [topoFile, statesFile, series]);

  const sortedStates = useMemo(
    () =>
      Object.values(statesMap).sort(
        (a, b) => (b.newUsersJuly2026 ?? -1) - (a.newUsersJuly2026 ?? -1)
      ),
    [statesMap]
  );

  const hasGrievanceSplit = useMemo(
    () =>
      Object.values(statesMap).some(
        (s) => s.received !== null || s.disposed !== null || s.pending !== null
      ),
    [statesMap]
  );

  const maxMetricValue = useMemo(() => {
    let max = 0;
    for (const st of Object.values(statesMap)) {
      const val =
        metricMode === 'newUsers'
          ? st.newUsersJuly2026
          : metricMode === 'received'
            ? st.received
            : metricMode === 'disposed'
              ? st.disposed
              : st.pending;
      if (typeof val === 'number' && val > max) max = val;
    }
    return max;
  }, [statesMap, metricMode]);

  const { pathGen, projectedFeatures } = useMemo(() => {
    if (!geoCollection) return { pathGen: null, projectedFeatures: [] as Array<{ feature: Feature<Geometry, StateGeoProps>; slug: string; rawName: string; d: string; centroid: [number, number] }> };
    const projection = geoMercator().fitExtent(
      [
        [24, 20],
        [576, 620],
      ],
      geoCollection
    );
    const generator = geoPath(projection);
    const items = geoCollection.features.map((f) => {
      const rawName = f.properties?.st_nm || f.properties?.NAME_1 || f.properties?.name || 'Unknown';
      const slug = normalizeStateSlug(rawName);
      return {
        feature: f,
        slug,
        rawName,
        d: generator(f) || '',
        centroid: generator.centroid(f),
      };
    });
    return { pathGen: generator, projectedFeatures: items };
  }, [geoCollection]);

  const getMetricValue = (rec: StateRecord | undefined): number | null => {
    if (!rec) return null;
    if (metricMode === 'newUsers') return rec.newUsersJuly2026 ?? null;
    if (metricMode === 'received') return rec.received;
    if (metricMode === 'disposed') return rec.disposed;
    return rec.pending;
  };

  const getFillColor = (slug: string): string => {
    const rec = statesMap[slug];
    const val = getMetricValue(rec);
    if (val === null || maxMetricValue <= 0) return '#1B1B20';

    const ratio = Math.sqrt(val / maxMetricValue);
    if (ratio >= 0.78) return '#D97706';
    if (ratio >= 0.56) return '#B45309';
    if (ratio >= 0.36) return '#92400E';
    if (ratio >= 0.18) return '#5C2B0E';
    return '#2D1D14';
  };

  const selectedState = selectedSlug ? statesMap[selectedSlug] : null;
  const hoveredState = hoveredSlug ? statesMap[hoveredSlug] : null;

  const handleExportStatePng = async (rec: StateRecord) => {
    await exportStateScorecardPng(rec, lang);
    onNotify(t.common.pngDownloaded);
  };

  const metricPills: Array<{ id: MapMetricMode; label: string; isPending: boolean }> = [
    { id: 'newUsers', label: t.map.metricNewUsers, isPending: false },
    { id: 'received', label: t.map.metricReceived, isPending: !hasGrievanceSplit },
    { id: 'disposed', label: t.map.metricDisposed, isPending: !hasGrievanceSplit },
    { id: 'pending', label: t.map.metricPending, isPending: !hasGrievanceSplit },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            {t.map.kicker}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.map.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.map.subtitle}</p>
        </div>

        <TrustActions
          lang={lang}
          t={t}
          periodLabel="July 2026"
          reportNumber={51}
          onNotify={onNotify}
        />
      </div>

      {/* Live Status Banner */}
      <div className="rounded-lg bg-[#141417] border border-[#F59E0B]/40 p-4 space-y-1">
        <p className="text-xs font-semibold text-[#F59E0B]">{t.map.liveBannerTitle}</p>
        <p className="text-xs text-[#D4D4D8] leading-relaxed">{t.map.liveBannerDesc}</p>
      </div>

      {/* Metric Toggle + Quick Jump State Selector */}
      <div className="rounded-lg bg-[#141417] border border-[#27272A] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {metricPills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setMetricMode(pill.id)}
              className={`shrink-0 px-3.5 min-h-[42px] rounded-md text-xs font-medium border transition-colors ${
                metricMode === pill.id
                  ? 'bg-[#F59E0B] text-[#09090B] border-[#F59E0B] font-semibold'
                  : 'bg-[#09090B] text-[#E4E4E7] border-[#27272A] hover:border-[#F59E0B]/70'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label htmlFor="pah-state-jump" className="sr-only">
            {t.map.quickJumpLabel}
          </label>
          <select
            id="pah-state-jump"
            value={selectedSlug || ''}
            onChange={(e) => setSelectedSlug(e.target.value || null)}
            className="w-full sm:w-64 min-h-[44px] rounded-md bg-[#09090B] border border-[#27272A] px-3 text-xs text-[#FAFAFA] focus:border-[#F59E0B] focus:outline-none"
          >
            <option value="">{t.map.quickJumpPlaceholder}</option>
            {sortedStates.map((st) => (
              <option key={st.slug} value={st.slug}>
                {getStateDisplayName(st.slug, st.name, lang)} (
                {st.newUsersJuly2026 !== null && st.newUsersJuly2026 !== undefined
                  ? formatIndianNumber(st.newUsersJuly2026)
                  : 'N/A'}
                )
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split Workspace: Interactive Bundled Vector India Map + State Inspector / Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Vector Map Canvas */}
        <div className="lg:col-span-7 rounded-lg bg-[#141417] border border-[#27272A] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
            <span>{t.map.tapHint}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
                aria-label="Zoom in"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#09090B] border border-[#27272A] text-[#FAFAFA] hover:border-[#F59E0B]"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                aria-label="Zoom out"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#09090B] border border-[#27272A] text-[#FAFAFA] hover:border-[#F59E0B]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setSelectedSlug(null);
                }}
                aria-label={t.common.reset}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#09090B] border border-[#27272A] text-[#FAFAFA] hover:border-[#F59E0B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Sync Pending Banner inside Map when Received/Disposed/Pending selected before state sync */}
          {metricMode !== 'newUsers' && !hasGrievanceSplit && (
            <div className="rounded-md bg-[#09090B] border border-[#27272A] px-3.5 py-2.5 text-xs text-[#F59E0B]">
              {t.map.syncPendingPillNote} —{' '}
              <button
                type="button"
                onClick={() => setMetricMode('newUsers')}
                className="underline font-semibold"
              >
                {t.map.metricNewUsers}
              </button>
            </div>
          )}

          {loading ? (
            <div className="h-[460px] flex items-center justify-center text-sm text-[#A1A1AA]">
              {t.common.loadingView}
            </div>
          ) : error || !pathGen ? (
            <div className="h-[360px] flex items-center justify-center text-sm text-[#FB7185]">
              {error || 'Map geometry unavailable'}
            </div>
          ) : (
            <div className="relative rounded-md bg-[#09090B] border border-[#27272A] overflow-hidden">
              {/* Hover Status Strip */}
              <div className="px-3 py-2 border-b border-[#27272A] flex items-center justify-between text-xs min-h-[36px]">
                {hoveredState ? (
                  <>
                    <span className="font-medium text-[#FAFAFA] truncate">
                      {getStateDisplayName(hoveredState.slug, hoveredState.name, lang)}
                    </span>
                    <span className="font-mono text-[#F59E0B] tabular-nums shrink-0 ml-2">
                      {metricMode === 'newUsers'
                        ? `${formatIndianNumber(hoveredState.newUsersJuly2026)} ${lang === 'hi' ? 'यूज़र' : 'users'}`
                        : t.map.drawerSyncPending}
                    </span>
                  </>
                ) : (
                  <span className="text-[#71717A] font-mono text-[11px]">
                    {t.map.legendActive}{' '}
                    {metricMode === 'newUsers' ? t.map.metricNewUsers : t.map.syncPendingPillNote}
                  </span>
                )}
              </div>

              <div className="overflow-auto max-h-[560px]">
                <svg
                  viewBox="0 0 600 640"
                  role="img"
                  aria-label="Vector map of all 28 States and 8 Union Territories of India including Jammu & Kashmir and Ladakh"
                  className="w-full h-auto block select-none"
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                    transition: 'transform 160ms ease-out',
                  }}
                >
                  <g>
                    {projectedFeatures.map((item) => {
                      const isSelected = selectedSlug === item.slug;
                      const isHovered = hoveredSlug === item.slug;
                      return (
                        <path
                          key={item.slug}
                          d={item.d}
                          fill={getFillColor(item.slug)}
                          stroke={isSelected ? '#FAFAFA' : isHovered ? '#F59E0B' : '#3F3F46'}
                          strokeWidth={isSelected ? 1.8 : isHovered ? 1.4 : 0.75}
                          className="cursor-pointer transition-colors"
                          onMouseEnter={() => setHoveredSlug(item.slug)}
                          onMouseLeave={() => setHoveredSlug(null)}
                          onClick={() => setSelectedSlug(item.slug)}
                        />
                      );
                    })}

                    {/* Proportional Bubbles for Live July 2026 Registrations */}
                    {metricMode === 'newUsers' &&
                      maxMetricValue > 0 &&
                      projectedFeatures.map((item) => {
                        const rec = statesMap[item.slug];
                        const val = rec?.newUsersJuly2026;
                        if (!val || val < 1500 || Number.isNaN(item.centroid[0])) return null;
                        const radius = Math.max(3, Math.min(13, Math.sqrt(val / maxMetricValue) * 13));
                        return (
                          <circle
                            key={`bubble-${item.slug}`}
                            cx={item.centroid[0]}
                            cy={item.centroid[1]}
                            r={radius}
                            fill="#F59E0B"
                            fillOpacity={0.35}
                            stroke="#F59E0B"
                            strokeWidth={1}
                            pointerEvents="none"
                          />
                        );
                      })}
                  </g>
                </svg>
              </div>
            </div>
          )}

          {/* Legend & Attribution */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A1A1AA]">
            <div className="flex items-center gap-1.5">
              <span>{t.map.legendScalePrefix}</span>
              <span className="inline-block w-3 h-3 rounded-sm bg-[#2D1D14] border border-[#3F3F46]" />
              <span className="inline-block w-3 h-3 rounded-sm bg-[#5C2B0E]" />
              <span className="inline-block w-3 h-3 rounded-sm bg-[#92400E]" />
              <span className="inline-block w-3 h-3 rounded-sm bg-[#B45309]" />
              <span className="inline-block w-3 h-3 rounded-sm bg-[#D97706]" />
              <span>
                6 – {formatIndianNumber(maxMetricValue || 17819)}
              </span>
            </div>
            <span className="text-[#71717A]">36 / 36 States & UTs</span>
          </div>
          <p className="text-[11px] text-[#71717A]">{t.map.sourceNote}</p>
        </div>

        {/* Right Panel: Selected State Scorecard OR Ranked July 2026 State Registrations Table */}
        <div className="lg:col-span-5 space-y-4">
          {selectedState && (
            <section
              aria-label="Selected State Scorecard"
              className="rounded-lg bg-[#141417] border border-[#F59E0B] p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#F59E0B]">
                    {selectedState.type === 'UT' ? t.map.drawerUt : t.map.drawerState} · July 2026
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-[#FAFAFA] mt-0.5">
                    {getStateDisplayName(selectedState.slug, selectedState.name, lang)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  aria-label={t.common.close}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#09090B] border border-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Live Verified Metric */}
              <div className="p-4 rounded-md bg-[#09090B] border border-[#F59E0B]/40">
                <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
                  {t.map.drawerNewUsers}
                </span>
                <span className="block font-mono text-3xl font-bold text-[#F59E0B] tabular-nums mt-1">
                  {selectedState.newUsersJuly2026 !== null &&
                  selectedState.newUsersJuly2026 !== undefined
                    ? formatIndianNumber(selectedState.newUsersJuly2026)
                    : t.map.drawerSyncPending}
                </span>
              </div>

              {/* Grievance Split Grid (Honest Sync Pending when null) */}
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: t.map.drawerReceived, val: selectedState.received },
                  { label: t.map.drawerDisposed, val: selectedState.disposed },
                  { label: t.map.drawerPending, val: selectedState.pending },
                  {
                    label: t.map.drawerDisposalRate,
                    val:
                      selectedState.disposalRate !== null
                        ? `${selectedState.disposalRate.toFixed(1)}%`
                        : null,
                  },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="p-3 rounded-md bg-[#09090B] border border-[#27272A]"
                  >
                    <span className="block text-[10px] font-mono uppercase text-[#71717A]">
                      {box.label}
                    </span>
                    <span
                      className={`block mt-1 font-mono text-sm font-semibold tabular-nums ${
                        box.val === null ? 'text-[#71717A]' : 'text-[#FAFAFA]'
                      }`}
                    >
                      {box.val === null
                        ? t.map.drawerSyncPending
                        : typeof box.val === 'number'
                          ? formatIndianNumber(box.val)
                          : box.val}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">{t.map.drawerGrievanceNote}</p>

              <button
                type="button"
                onClick={() => void handleExportStatePng(selectedState)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-md bg-[#F59E0B] text-[#09090B] text-xs font-semibold hover:bg-[#D97706] transition-colors"
              >
                <ImageIcon className="w-4 h-4" />
                <span>{t.common.downloadPng}</span>
              </button>
            </section>
          )}

          {/* Ranked July 2026 State Registrations List */}
          <section className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#27272A]">
              <h2 className="font-serif text-base font-semibold text-[#FAFAFA]">
                {t.map.topStatesTitle}
              </h2>
            </div>
            <div className="max-h-[420px] overflow-y-auto divide-y divide-[#27272A]/80">
              {sortedStates.map((st, idx) => (
                <button
                  key={st.slug}
                  type="button"
                  onClick={() => setSelectedSlug(st.slug)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#1C1C21] min-h-[44px] ${
                    selectedSlug === st.slug ? 'bg-[#1C1C21]' : ''
                  }`}
                >
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#71717A] w-6 shrink-0">
                      #{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-[#FAFAFA] truncate">
                      {getStateDisplayName(st.slug, st.name, lang)}
                    </span>
                  </div>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#F59E0B] tabular-nums shrink-0">
                    {st.newUsersJuly2026 !== null && st.newUsersJuly2026 !== undefined
                      ? formatIndianNumber(st.newUsersJuly2026)
                      : 'N/A'}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      <DirectActionHub lang={lang} t={t} filterCategories={['grievance', 'reports']} />
    </div>
  );
};
