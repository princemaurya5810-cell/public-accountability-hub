/* Public Accountability Hub — India State & UT Accountability Map (Lazy-Loaded ONLY on /india-map/) */
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

(function () {
  'use strict';

  const LOGO_SVG_PATH = 'M93.8 73.9C93.0 76.2 91.8 78.4 90.4 80.4C89.0 82.3 87.3 84.0 85.4 85.4C83.3 86.9 81.0 88.2 78.6 89.1C76.3 90.0 73.7 90.5 71.2 90.8C69.0 91.1 66.8 91.1 64.6 90.9C61.7 90.7 58.7 90.6 56.0 89.5C52.1 88.1 49.2 83.9 45.1 83.6C42.1 83.4 40.2 87.1 37.5 88.2C34.9 89.3 32.2 89.9 29.4 90.2C26.3 90.5 23.0 90.7 19.9 90.2C16.6 89.5 13.4 88.2 10.4 86.6C8.9 85.8 7.7 84.4 6.7 82.9C5.6 81.0 4.7 78.9 4.3 76.8C3.8 74.7 3.9 72.5 4.1 70.4C4.3 68.8 4.8 67.3 5.6 65.8C6.5 64.1 7.6 62.4 9.0 61.1C10.6 59.5 12.4 58.3 14.4 57.3C16.1 56.3 18.0 55.6 19.9 55.1C22.9 54.3 27.1 53.8 29.1 53.4C29.0 51.1 28.4 46.4 28.6 43.0C28.7 40.7 29.3 38.4 30.2 36.3C31.2 33.9 32.5 31.5 34.4 29.6C36.4 27.6 38.8 26.0 41.4 24.9C43.6 23.9 46.1 23.5 48.5 23.5C51.2 23.4 54.1 23.6 56.7 24.4C59.0 25.1 61.2 26.3 63.0 27.9C64.7 29.5 66.1 31.5 66.9 33.6C67.7 36.0 67.9 38.5 67.5 41.0C67.1 43.4 66.1 45.7 64.6 47.7C63.0 49.6 61.0 51.2 58.8 52.3C55.5 53.9 50.6 54.9 48.2 55.7C49.2 57.4 50.9 61.1 52.5 63.6C55.1 67.6 57.8 71.5 60.9 75.2C61.1 75.5 61.7 75.3 62.1 75.1C63.0 74.6 63.8 73.9 64.4 73.1C65.6 71.3 66.8 69.5 67.6 67.6C68.0 66.3 68.0 64.8 67.9 63.5C67.6 60.9 66.2 58.4 66.3 55.7C66.3 53.8 67.2 52.0 68.2 50.5C69.0 49.4 70.4 48.7 71.7 48.3C72.8 47.9 74.2 47.9 75.4 48.2C76.4 48.4 77.4 49.0 78.2 49.7C79.0 50.5 79.8 51.5 80.0 52.6C80.6 55.0 81.0 57.5 80.7 60.0C80.4 62.4 79.5 64.8 78.2 66.9C76.8 69.3 74.9 71.4 72.8 73.2C70.2 75.4 66.1 77.3 64.2 78.5C64.4 78.8 64.7 79.4 65.1 79.7C66.6 80.8 68.3 81.8 70.0 82.5C71.2 83.0 72.4 83.2 73.7 83.2C75.4 83.2 77.1 83.1 78.7 82.6C80.4 82.1 82.0 81.3 83.4 80.4C84.5 79.5 85.6 78.5 86.4 77.3C87.4 75.9 88.2 74.4 88.8 72.8C89.5 71.3 89.9 69.8 90.2 68.2C90.6 65.9 90.9 63.6 90.8 61.3C90.5 56.8 90.1 52.3 88.9 48.0C88.0 44.3 86.5 40.8 84.6 37.6C82.5 33.9 80.0 30.4 76.9 27.5C73.6 24.3 69.7 21.6 65.7 19.2C62.9 17.6 59.9 16.4 56.8 15.5C53.5 14.5 50.2 13.8 46.8 13.7C42.3 13.4 37.8 13.6 33.3 14.3C30.9 14.7 28.5 15.6 26.2 16.7C24.3 17.7 22.4 18.9 21.0 20.6C19.7 22.2 19.1 24.3 18.6 26.3C18.2 27.7 18.3 29.3 18.6 30.7C19.4 33.8 21.1 36.6 21.7 39.7C22.0 41.3 21.7 43.1 21.2 44.6C20.7 45.9 19.9 47.1 18.7 47.8C17.3 48.7 15.5 49.2 13.8 49.4C12.6 49.5 11.3 49.2 10.2 48.7C9.2 48.3 8.3 47.4 7.5 46.6C6.8 46.0 6.3 45.2 5.9 44.3C5.3 42.8 4.8 41.2 4.6 39.6C4.4 37.8 4.5 35.9 4.7 34.1C4.9 32.3 5.2 30.5 5.9 28.9C7.3 25.8 9.0 22.8 11.0 20.1C12.0 18.7 13.4 17.6 14.8 16.6C17.2 15.0 19.7 13.3 22.4 12.4C27.4 10.8 32.5 9.7 37.7 9.1C41.0 8.6 44.3 8.8 47.7 9.2C51.2 9.5 54.8 10.1 58.3 11.0C60.9 11.7 63.4 12.7 65.9 13.8C68.4 15.0 71.0 16.1 73.2 17.8C77.1 20.9 80.9 24.3 84.3 27.9C86.1 29.9 87.5 32.3 88.9 34.6C90.3 36.9 91.5 39.3 92.5 41.9C93.6 44.8 94.4 47.9 95.1 50.9C95.6 53.1 95.8 55.2 95.9 57.4C96.1 60.1 96.2 62.9 95.8 65.6C95.5 68.4 94.8 71.2 93.8 73.9Z M46.8 51.6C47.6 50.7 49.8 49.3 50.7 47.7C52.0 45.2 52.7 42.4 52.9 39.6C53.2 36.6 52.6 33.6 52.1 30.7C51.9 29.8 51.4 29.0 50.8 28.5C50.3 28.0 49.6 27.6 49.0 27.8C47.7 28.2 46.4 29.0 45.7 30.1C44.6 31.8 44.1 33.8 43.9 35.7C43.7 39.0 43.9 42.4 44.5 45.6C44.9 47.7 46.3 50.3 46.8 51.6Z M29.1 57.7C27.8 58.5 26.5 59.5 25.6 60.7C24.7 61.8 24.1 63.1 23.7 64.5C23.2 66.7 23.0 69.0 23.1 71.3C23.2 72.9 23.5 74.5 24.1 76.0C24.7 77.4 25.5 78.9 26.6 80.0C27.8 81.1 29.4 82.1 31.0 82.5C32.7 83.0 34.6 82.9 36.4 82.7C37.4 82.6 38.4 82.3 39.3 81.8C40.2 81.2 41.2 80.1 41.7 79.6C40.3 77.5 37.2 73.3 35.4 69.9C33.4 66.1 32.3 61.8 30.4 58.0C30.2 57.6 29.5 57.5 29.1 57.7Z';
  const SITE_NAME = 'Public Accountability Hub';
  const DISCLAIMER_SHORT = 'Independent public-interest data project. Not affiliated with or endorsed by the Government of India.';

  const VIEW_W = 740;
  const VIEW_H = 820;

  const METRIC_META = {
    received: {
      key: 'received',
      accent: '#FB923C',
      accentSoft: 'rgba(251, 146, 60, 0.22)',
      accentBorder: 'rgba(251, 146, 60, 0.65)',
      i18nKey: 'metricReceived',
      fallbackEn: 'Received',
      fallbackHi: 'प्राप्त'
    },
    disposed: {
      key: 'disposed',
      accent: '#34D399',
      accentSoft: 'rgba(52, 211, 153, 0.22)',
      accentBorder: 'rgba(52, 211, 153, 0.65)',
      i18nKey: 'metricDisposed',
      fallbackEn: 'Disposed',
      fallbackHi: 'निस्तारित'
    },
    pending: {
      key: 'pending',
      accent: '#F59E0B',
      accentSoft: 'rgba(245, 158, 11, 0.22)',
      accentBorder: 'rgba(245, 158, 11, 0.65)',
      i18nKey: 'metricPending',
      fallbackEn: 'Pending',
      fallbackHi: 'लंबित'
    }
  };

  /* Small territories get enlarged crisp tap targets so mobile users can tap them easily */
  const SMALL_TERRITORIES = new Set([
    'delhi',
    'chandigarh',
    'goa',
    'puducherry',
    'lakshadweep',
    'dadra-and-nagar-haveli-and-daman-and-diu',
    'andaman-and-nicobar-islands',
    'sikkim',
    'tripura'
  ]);

  function slugifyState(name) {
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function fmtIN(n) {
    if (n === null || n === undefined || Number.isNaN(Number(n))) return null;
    return Number(n).toLocaleString('en-IN');
  }

  function computeDisposalRate(rec) {
    if (!rec) return null;
    if (typeof rec.disposalRate === 'number' && !Number.isNaN(rec.disposalRate)) {
      return rec.disposalRate;
    }
    if (typeof rec.received === 'number' && rec.received > 0 && typeof rec.disposed === 'number') {
      return (rec.disposed / rec.received) * 100;
    }
    return null;
  }

  function getLang() {
    if (window.PAH_I18N && window.PAH_I18N.lang) return window.PAH_I18N.lang;
    try {
      return localStorage.getItem('pah_lang') === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  }

  function t(key, fallbackEn, fallbackHi) {
    const lang = getLang();
    const dict = window.PAH_I18N && window.PAH_I18N.dict && window.PAH_I18N.dict.indiaMap;
    if (dict && dict[key]) return dict[key];
    return lang === 'hi' ? (fallbackHi || fallbackEn) : fallbackEn;
  }

  function getDisplayName(rec) {
    if (!rec) return '';
    return getLang() === 'hi' && rec.nameHi ? rec.nameHi : rec.name;
  }

  function getTypeLabel(rec) {
    if (!rec) return '';
    return rec.type === 'UT'
      ? t('drawerUtType', 'Union Territory', 'केंद्र शासित प्रदेश')
      : t('drawerStateType', 'State', 'राज्य');
  }

  function getMainLandmassCentroid(feat, pathGen) {
    if (!feat || !feat.geometry) return [VIEW_W / 2, VIEW_H / 2];
    if (feat.geometry.type === 'MultiPolygon') {
      let bestPoly = null;
      let bestArea = -1;
      for (const coords of feat.geometry.coordinates) {
        const sub = { type: 'Feature', geometry: { type: 'Polygon', coordinates: coords } };
        const area = pathGen.area(sub);
        if (area > bestArea) {
          bestArea = area;
          bestPoly = sub;
        }
      }
      if (bestPoly) {
        const c = pathGen.centroid(bestPoly);
        if (Number.isFinite(c[0]) && Number.isFinite(c[1])) return c;
      }
    }
    const c = pathGen.centroid(feat);
    return Number.isFinite(c[0]) && Number.isFinite(c[1]) ? c : [VIEW_W / 2, VIEW_H / 2];
  }

  function toast(msg) {
    if (typeof window.PAH_TOAST === 'function') {
      window.PAH_TOAST(msg);
    }
  }

  function blendAccent(hex, intensity) {
    // Blends matte charcoal #18181D toward active metric hex cleanly without harsh glare
    const r0 = 24;
    const g0 = 24;
    const b0 = 29;
    const r1 = parseInt(hex.slice(1, 3), 16);
    const g1 = parseInt(hex.slice(3, 5), 16);
    const b1 = parseInt(hex.slice(5, 7), 16);
    const a = Math.max(0.14, Math.min(0.85, 0.16 + intensity * 0.68));
    const r = Math.round(r0 + (r1 - r0) * a);
    const g = Math.round(g0 + (g1 - g0) * a);
    const b = Math.round(b0 + (b1 - b0) * a);
    return `rgb(${r}, ${g}, ${b})`;
  }

  async function initIndiaMap() {
    const root = document.getElementById('india-map-root');
    const stage = document.getElementById('india-map-stage');
    if (!root || !stage) return;
    if (root.dataset.mapMounted === '1') return;
    root.dataset.mapMounted = '1';

    const metricBtns = Array.from(root.querySelectorAll('[data-map-metric]'));
    const zoomInBtn = document.getElementById('map-zoom-in');
    const zoomOutBtn = document.getElementById('map-zoom-out');
    const zoomResetBtn = document.getElementById('map-zoom-reset');
    const zoomReadout = document.getElementById('map-zoom-readout');
    const quickSelect = document.getElementById('india-map-select');
    const periodSelect = document.getElementById('map-period-select');
    const awaitingBanner = document.getElementById('india-map-awaiting-banner');
    const legendMetricLabel = document.getElementById('map-legend-metric');
    const legendScaleEl = document.getElementById('map-legend-scale');
    const tooltip = document.getElementById('india-map-tooltip');

    const drawer = document.getElementById('state-scorecard-drawer');
    const drawerBackdrop = document.getElementById('state-scorecard-backdrop');
    const drawerClose = document.getElementById('state-drawer-close');
    const drawerTitle = document.getElementById('state-drawer-title');
    const drawerMeta = document.getElementById('state-drawer-meta');
    const drawerStatus = document.getElementById('state-drawer-status');
    const drawerValReceived = document.getElementById('state-val-received');
    const drawerValDisposed = document.getElementById('state-val-disposed');
    const drawerValPending = document.getElementById('state-val-pending');
    const drawerValRate = document.getElementById('state-val-rate');
    const drawerAwaitingBox = document.getElementById('state-drawer-awaiting');
    const drawerSourceText = document.getElementById('state-drawer-source');
    const drawerPngBtn = document.getElementById('state-download-png');
    const drawerTiles = {
      received: document.getElementById('state-tile-received'),
      disposed: document.getElementById('state-tile-disposed'),
      pending: document.getElementById('state-tile-pending')
    };

    let activeMetric = 'received';
    let selectedSlug = null;
    let manifest = null;
    let statesMeta = null;
    let statesData = {};
    let geoFeatures = [];
    const featureBySlug = {};
    const pathElBySlug = {};
    const bubbleElBySlug = {};

    // Zoom & pan state
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let isDragging = false;
    let dragStart = null;
    let dragMoved = false;

    const supportsFineHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let topoData;
    try {
      const [topoRes, manifestRes] = await Promise.all([
        fetch('/data/india-states.topo.json'),
        fetch('/data/manifest.json').catch(() => null)
      ]);
      if (!topoRes.ok) throw new Error('Map topology fetch failed');
      topoData = await topoRes.json();
      if (manifestRes && manifestRes.ok) {
        manifest = await manifestRes.json();
      }
      const initialStateFile = (manifest && manifest.modules && manifest.modules.states && manifest.modules.states.activeFile)
        || '/data/states/placeholder.json';
      const statesRes = await fetch(initialStateFile);
      if (!statesRes.ok) throw new Error('State data fetch failed');
      statesMeta = await statesRes.json();
      statesData = statesMeta.statesData || {};
    } catch {
      stage.innerHTML = '<div class="india-map-loading">Unable to load India map boundary data. Please reload the page.</div>';
      return;
    }

    const fc = feature(topoData, topoData.objects.states);
    geoFeatures = fc.features;

    const projection = geoMercator().fitExtent([[24, 20], [VIEW_W - 24, VIEW_H - 20]], fc);
    const pathGen = geoPath(projection);

    function syncStatesWithFeatures(rawStates) {
      const next = Object.assign({}, rawStates || {});
      geoFeatures.forEach((f) => {
        const stName = f.properties.st_nm || f.properties.NAME_1 || 'Unknown';
        const slug = f._slug || slugifyState(stName);
        f._slug = slug;
        if (!f._centroid) f._centroid = getMainLandmassCentroid(f, pathGen);
        featureBySlug[slug] = f;
        if (!next[slug]) {
          next[slug] = {
            id: f.properties.st_code || slug,
            slug,
            name: stName,
            nameHi: stName,
            type: 'State',
            received: null,
            disposed: null,
            pending: null,
            disposalRate: null,
            status: 'awaiting_data'
          };
        }
      });
      statesData = next;
      if (awaitingBanner) {
        const hasLive = statesMeta && statesMeta.status === 'live';
        awaitingBanner.style.display = hasLive ? 'none' : 'block';
      }
    }

    syncStatesWithFeatures(statesData);

    // Build crisp SVG DOM
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${VIEW_W} ${VIEW_H}`);
    svg.setAttribute('class', 'india-map-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Interactive Vector Map of India covering all 28 States and 8 Union Territories');

    const viewportG = document.createElementNS(svgNS, 'g');
    viewportG.setAttribute('class', 'india-map-viewport');

    const statesG = document.createElementNS(svgNS, 'g');
    statesG.setAttribute('class', 'india-map-states');

    const bubblesG = document.createElementNS(svgNS, 'g');
    bubblesG.setAttribute('class', 'india-map-bubbles');

    geoFeatures.forEach((f) => {
      const slug = f._slug;
      const rec = statesData[slug];
      const d = pathGen(f);
      if (!d) return;

      const pathEl = document.createElementNS(svgNS, 'path');
      pathEl.setAttribute('d', d);
      pathEl.setAttribute('class', 'india-state-path');
      pathEl.setAttribute('data-state-slug', slug);
      pathEl.setAttribute('tabindex', '0');
      pathEl.setAttribute('role', 'button');
      pathEl.setAttribute('aria-label', rec.name);

      pathEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectState(slug, true);
        }
      });

      if (supportsFineHover) {
        pathEl.addEventListener('mouseenter', (e) => showTooltip(slug, e));
        pathEl.addEventListener('mousemove', (e) => positionTooltip(e));
        pathEl.addEventListener('mouseleave', hideTooltip);
      }

      statesG.appendChild(pathEl);
      pathElBySlug[slug] = pathEl;

      // Proportional bubble + small-UT tap helper marker
      const [cx, cy] = f._centroid;
      const gBubble = document.createElementNS(svgNS, 'g');
      gBubble.setAttribute('class', 'india-bubble-node');
      gBubble.setAttribute('data-state-slug', slug);
      gBubble.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);

      const hitCircle = document.createElementNS(svgNS, 'circle');
      hitCircle.setAttribute('r', SMALL_TERRITORIES.has(slug) ? '12' : '8');
      hitCircle.setAttribute('class', 'india-bubble-hit');
      hitCircle.setAttribute('data-state-slug', slug);

      const dotCircle = document.createElementNS(svgNS, 'circle');
      dotCircle.setAttribute('r', SMALL_TERRITORIES.has(slug) ? '4' : '0');
      dotCircle.setAttribute('class', SMALL_TERRITORIES.has(slug) ? 'india-bubble-circle is-ut-dot' : 'india-bubble-circle');
      dotCircle.setAttribute('data-state-slug', slug);

      if (supportsFineHover) {
        gBubble.addEventListener('mouseenter', (e) => showTooltip(slug, e));
        gBubble.addEventListener('mousemove', (e) => positionTooltip(e));
        gBubble.addEventListener('mouseleave', hideTooltip);
      }

      gBubble.appendChild(hitCircle);
      gBubble.appendChild(dotCircle);
      bubblesG.appendChild(gBubble);
      bubbleElBySlug[slug] = { group: gBubble, dot: dotCircle, hit: hitCircle };
    });

    viewportG.appendChild(statesG);
    viewportG.appendChild(bubblesG);
    svg.appendChild(viewportG);
    stage.innerHTML = '';
    stage.appendChild(svg);

    function clampTransform(nextScale, nextTx, nextTy) {
      const s = Math.max(1, Math.min(5, nextScale));
      if (s <= 1.001) return { s: 1, x: 0, y: 0 };
      const maxDx = (VIEW_W * (s - 1)) * 0.65;
      const maxDy = (VIEW_H * (s - 1)) * 0.65;
      const centerX = VIEW_W / 2;
      const centerY = VIEW_H / 2;
      const baseTx = centerX * (1 - s);
      const baseTy = centerY * (1 - s);
      const x = Math.max(baseTx - maxDx, Math.min(baseTx + maxDx, nextTx));
      const y = Math.max(baseTy - maxDy, Math.min(baseTy + maxDy, nextTy));
      return { s, x, y };
    }

    function applyTransform() {
      viewportG.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${scale.toFixed(3)})`);
      svg.style.setProperty('--map-stroke-w', `${(0.95 / scale).toFixed(3)}px`);
      svg.classList.toggle('is-zoomed', scale > 1.01);
      if (zoomReadout) zoomReadout.textContent = `${Math.round(scale * 100)}%`;
      if (zoomResetBtn) zoomResetBtn.disabled = scale <= 1.01 && Math.abs(tx) < 1 && Math.abs(ty) < 1;
    }

    function zoomAroundCenter(factor) {
      const nextS = Math.max(1, Math.min(5, scale * factor));
      const cx = VIEW_W / 2;
      const cy = VIEW_H / 2;
      const ratio = nextS / scale;
      const nextTx = cx - (cx - tx) * ratio;
      const nextTy = cy - (cy - ty) * ratio;
      const clamped = clampTransform(nextS, nextTx, nextTy);
      scale = clamped.s;
      tx = clamped.x;
      ty = clamped.y;
      applyTransform();
    }

    function resetView() {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform();
    }

    // Touch-safe pointer tap & pan (only pans when zoomed > 1x so normal mobile vertical scroll is NEVER blocked!)
    svg.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const targetSlug = e.target && e.target.getAttribute ? e.target.getAttribute('data-state-slug') : null;
      dragStart = {
        x: e.clientX,
        y: e.clientY,
        tx,
        ty,
        slug: targetSlug,
        pointerId: e.pointerId
      };
      dragMoved = false;
      isDragging = scale > 1.01;
      if (isDragging && svg.setPointerCapture) {
        try { svg.setPointerCapture(e.pointerId); } catch {}
      }
    });

    svg.addEventListener('pointermove', (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        dragMoved = true;
      }
      if (isDragging && dragMoved) {
        const rect = svg.getBoundingClientRect();
        const scaleX = VIEW_W / Math.max(1, rect.width);
        const scaleY = VIEW_H / Math.max(1, rect.height);
        const clamped = clampTransform(scale, dragStart.tx + dx * scaleX, dragStart.ty + dy * scaleY);
        tx = clamped.x;
        ty = clamped.y;
        applyTransform();
      }
    });

    function finishPointer(e) {
      if (!dragStart) return;
      const info = dragStart;
      dragStart = null;
      isDragging = false;
      if (svg.releasePointerCapture) {
        try { svg.releasePointerCapture(info.pointerId); } catch {}
      }
      if (!dragMoved && info.slug) {
        selectState(info.slug, true);
      }
    }

    svg.addEventListener('pointerup', finishPointer);
    svg.addEventListener('pointercancel', () => {
      dragStart = null;
      isDragging = false;
    });

    svg.addEventListener('dblclick', (e) => {
      e.preventDefault();
      if (scale < 2.2) zoomAroundCenter(1.55);
      else resetView();
    });

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => zoomAroundCenter(1.35));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => zoomAroundCenter(1 / 1.35));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', resetView);

    function showTooltip(slug, e) {
      if (!tooltip) return;
      const rec = statesData[slug];
      if (!rec) return;
      const val = rec[activeMetric];
      const meta = METRIC_META[activeMetric];
      const metricName = t(meta.i18nKey, meta.fallbackEn, meta.fallbackHi);
      const valText = fmtIN(val) !== null
        ? `${metricName}: <strong>${fmtIN(val)}</strong>`
        : `<span style="color:var(--ink-muted);">${t('awaitingShort', 'Awaiting DARPG State Report Data', 'DARPG राज्य रिपोर्ट डेटा की प्रतीक्षा')}</span>`;
      tooltip.innerHTML = `<div class="map-tip-title">${getDisplayName(rec)}</div><div class="map-tip-sub">${getTypeLabel(rec)} · ${valText}</div>`;
      tooltip.classList.add('show');
      positionTooltip(e);
    }

    function positionTooltip(e) {
      if (!tooltip || !tooltip.classList.contains('show')) return;
      const stageRect = stage.getBoundingClientRect();
      const x = Math.min(stageRect.width - 210, Math.max(12, e.clientX - stageRect.left + 14));
      const y = Math.min(stageRect.height - 64, Math.max(12, e.clientY - stageRect.top - 52));
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    }

    function hideTooltip() {
      if (tooltip) tooltip.classList.remove('show');
    }

    function populateQuickSelect() {
      if (!quickSelect) return;
      const placeholder = t('quickSelectPlaceholder', 'Select any of 36 States & UTs...', 'सभी 36 राज्यों और UT में से चुनें...');
      const sorted = Object.values(statesData).sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b)));
      quickSelect.innerHTML = `<option value="">${placeholder}</option>` + sorted.map((rec) =>
        `<option value="${rec.slug}">${getDisplayName(rec)} (${getTypeLabel(rec)})</option>`
      ).join('');
      if (selectedSlug) quickSelect.value = selectedSlug;
    }

    if (quickSelect) {
      quickSelect.addEventListener('change', () => {
        if (quickSelect.value) {
          selectState(quickSelect.value, true);
        }
      });
    }

    function updateMapVisuals() {
      const meta = METRIC_META[activeMetric];
      root.style.setProperty('--map-accent', meta.accent);
      root.style.setProperty('--map-accent-soft', meta.accentSoft);
      root.style.setProperty('--map-accent-border', meta.accentBorder);

      const numericVals = Object.values(statesData)
        .map((r) => r[activeMetric])
        .filter((v) => typeof v === 'number' && !Number.isNaN(v) && v >= 0);
      const maxVal = numericVals.length ? Math.max(...numericVals) : 0;

      geoFeatures.forEach((f) => {
        const slug = f._slug;
        const rec = statesData[slug];
        const pathEl = pathElBySlug[slug];
        const bubble = bubbleElBySlug[slug];
        const val = rec ? rec[activeMetric] : null;
        const isSelected = slug === selectedSlug;

        if (pathEl) {
          pathEl.classList.toggle('is-selected', isSelected);
          if (typeof val === 'number' && maxVal > 0) {
            const norm = val / maxVal;
            pathEl.style.fill = isSelected ? meta.accent : blendAccent(meta.accent, norm);
          } else {
            pathEl.style.fill = isSelected ? meta.accentSoft : '';
          }
        }

        if (bubble) {
          bubble.group.classList.toggle('is-selected', isSelected);
          if (typeof val === 'number' && maxVal > 0) {
            const r = Math.max(4, Math.min(22, 4 + Math.sqrt(val / maxVal) * 18));
            bubble.dot.setAttribute('r', r.toFixed(1));
            bubble.dot.style.fill = meta.accentSoft;
            bubble.dot.style.stroke = meta.accent;
            bubble.dot.style.opacity = '1';
          } else if (isSelected) {
            bubble.dot.setAttribute('r', '6');
            bubble.dot.style.fill = meta.accent;
            bubble.dot.style.stroke = '#09090B';
            bubble.dot.style.opacity = '1';
          } else if (SMALL_TERRITORIES.has(slug)) {
            bubble.dot.setAttribute('r', '3.8');
            bubble.dot.style.fill = '#27272A';
            bubble.dot.style.stroke = meta.accent;
            bubble.dot.style.opacity = '0.9';
          } else {
            bubble.dot.setAttribute('r', '0');
            bubble.dot.style.opacity = '0';
          }
        }
      });

      metricBtns.forEach((btn) => {
        const isAct = btn.getAttribute('data-map-metric') === activeMetric;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-pressed', String(isAct));
      });

      if (legendMetricLabel) {
        legendMetricLabel.textContent = t(meta.i18nKey, meta.fallbackEn, meta.fallbackHi);
        legendMetricLabel.style.color = meta.accent;
      }

      if (legendScaleEl) {
        if (maxVal > 0) {
          legendScaleEl.textContent = `0 – ${fmtIN(maxVal)}`;
        } else {
          legendScaleEl.textContent = t(
            'legendAwaitingScale',
            'Proportional bubbles & choropleth shading activate automatically once DARPG State/UT figures are loaded.',
            'DARPG राज्य/UT आँकड़े लोड होते ही आनुपातिक बबल और शेडिंग स्वतः सक्रिय हो जाएँगे।'
          );
        }
      }

      // Highlight active metric tile inside open scorecard drawer
      Object.entries(drawerTiles).forEach(([k, tile]) => {
        if (tile) tile.classList.toggle('is-active-metric', k === activeMetric);
      });
    }

    function renderDrawer(slug) {
      const rec = statesData[slug];
      if (!rec || !drawer) return;

      const hasData = typeof rec.received === 'number' || typeof rec.disposed === 'number' || typeof rec.pending === 'number';
      const rate = computeDisposalRate(rec);
      const awaitingShort = t('awaitingShort', 'Awaiting DARPG State Report Data', 'DARPG राज्य रिपोर्ट डेटा की प्रतीक्षा');

      if (drawerTitle) drawerTitle.textContent = getDisplayName(rec);
      if (drawerMeta) {
        drawerMeta.textContent = `${getTypeLabel(rec)} · ${rec.name !== getDisplayName(rec) ? rec.name + ' · ' : ''}Code ${rec.id}`;
      }
      if (drawerStatus) {
        drawerStatus.textContent = hasData && (rec.reportMonth || statesMeta.reportLabel)
          ? (rec.reportMonth || statesMeta.reportLabel)
          : awaitingShort;
        drawerStatus.classList.toggle('is-awaiting', !hasData);
      }

      if (drawerValReceived) drawerValReceived.textContent = fmtIN(rec.received) !== null ? fmtIN(rec.received) : '—';
      if (drawerValDisposed) drawerValDisposed.textContent = fmtIN(rec.disposed) !== null ? fmtIN(rec.disposed) : '—';
      if (drawerValPending) drawerValPending.textContent = fmtIN(rec.pending) !== null ? fmtIN(rec.pending) : '—';
      if (drawerValRate) drawerValRate.textContent = rate !== null ? `${rate.toFixed(1)}%` : '—';

      if (drawerAwaitingBox) {
        drawerAwaitingBox.style.display = hasData ? 'none' : 'block';
      }
      if (drawerSourceText) {
        drawerSourceText.textContent = hasData && statesMeta && statesMeta.source
          ? `Source: ${statesMeta.source}`
          : t(
            'sourceNote',
            'Boundary geometry: Survey of India / DataMeet aligned 36-State & UT vector TopoJSON · Data slot: DARPG Monthly State/UT CPGRAMS Report',
            'सीमा ज्यामिति: भारत सर्वेक्षण / DataMeet अनुरूप 36-राज्य एवं UT वेक्टर TopoJSON · डेटा स्रोत: DARPG मासिक राज्य/UT CPGRAMS रिपोर्ट'
          );
      }
    }

    function openDrawer(slug) {
      if (!drawer) return;
      renderDrawer(slug);
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      if (drawerBackdrop) drawerBackdrop.classList.add('open');
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (drawerBackdrop) drawerBackdrop.classList.remove('open');
    }

    function selectState(slug, shouldOpenDrawer) {
      if (!statesData[slug]) return;
      selectedSlug = slug;
      if (quickSelect) quickSelect.value = slug;
      updateMapVisuals();
      if (shouldOpenDrawer) openDrawer(slug);
    }

    /* 1200×675 Matte Black State Scorecard PNG Export with Traced '&' Logo, State Silhouette & Official DARPG Attribution */
    function exportStateScorecardPng(slug) {
      const rec = statesData[slug];
      const feat = featureBySlug[slug];
      if (!rec) return;

      const W = 1200;
      const H = 675;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const meta = METRIC_META[activeMetric];
      const hasData = typeof rec.received === 'number' || typeof rec.disposed === 'number' || typeof rec.pending === 'number';
      const rate = computeDisposalRate(rec);

      // Matte black background + elevated card
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#141417';
      ctx.fillRect(36, 36, W - 72, H - 72);
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, W - 72, H - 72);

      // Top accent rule
      ctx.fillStyle = meta.accent;
      ctx.fillRect(36, 36, W - 72, 4);

      // Kicker & State Title
      ctx.fillStyle = meta.accent;
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`INDIA STATE & UT SCORECARD  ·  ${rec.type === 'UT' ? 'UNION TERRITORY' : 'STATE'} (CODE ${rec.id})`, 70, 88);

      ctx.fillStyle = '#FAFAFA';
      ctx.font = '700 38px Georgia, "Fraunces", serif';
      const stateTitle = rec.name.length > 34 ? rec.name.slice(0, 32) + '…' : rec.name;
      ctx.fillText(stateTitle, 70, 140);

      // Status pill
      const statusText = hasData && statesMeta && statesMeta.reportLabel
        ? statesMeta.reportLabel
        : 'Awaiting DARPG State Report Data';
      ctx.fillStyle = hasData ? 'rgba(52, 211, 153, 0.14)' : 'rgba(245, 158, 11, 0.14)';
      ctx.fillRect(70, 158, 360, 32);
      ctx.strokeStyle = hasData ? 'rgba(52, 211, 153, 0.45)' : 'rgba(245, 158, 11, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(70, 158, 360, 32);
      ctx.fillStyle = hasData ? '#34D399' : '#F59E0B';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(statusText, 84, 179);

      // 4 Metric Cards (2x2 grid on left)
      const tiles = [
        { label: 'RECEIVED', val: fmtIN(rec.received) !== null ? fmtIN(rec.received) : 'Awaiting Data', color: '#FB923C' },
        { label: 'DISPOSED', val: fmtIN(rec.disposed) !== null ? fmtIN(rec.disposed) : 'Awaiting Data', color: '#34D399' },
        { label: 'PENDING', val: fmtIN(rec.pending) !== null ? fmtIN(rec.pending) : 'Awaiting Data', color: '#F59E0B' },
        { label: 'DISPOSAL RATE', val: rate !== null ? `${rate.toFixed(1)}%` : 'Awaiting Data', color: '#22D3EE' }
      ];

      tiles.forEach((tile, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 70 + col * 340;
        const y = 216 + row * 126;
        const w = 320;
        const h = 108;

        ctx.fillStyle = '#09090B';
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#27272A';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, w, h);

        ctx.fillStyle = tile.color;
        ctx.fillRect(x, y, 4, h);

        ctx.fillStyle = '#A1A1AA';
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(tile.label, x + 20, y + 32);

        ctx.fillStyle = hasData ? tile.color : '#D4D4D8';
        ctx.font = hasData ? '700 32px monospace' : '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(tile.val, x + 20, y + 76);
      });

      // Right Frame: Projected Vector Silhouette of this State/UT using d3-geo
      const mapBoxX = 770;
      const mapBoxY = 148;
      const mapBoxW = 360;
      const mapBoxH = 302;
      ctx.fillStyle = '#09090B';
      ctx.fillRect(mapBoxX, mapBoxY, mapBoxW, mapBoxH);
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(mapBoxX, mapBoxY, mapBoxW, mapBoxH);

      if (feat) {
        const miniProj = geoMercator().fitExtent(
          [[mapBoxX + 26, mapBoxY + 26], [mapBoxX + mapBoxW - 26, mapBoxY + mapBoxH - 38]],
          feat
        );
        const miniPath = geoPath(miniProj, ctx);
        ctx.save();
        ctx.beginPath();
        miniPath(feat);
        ctx.fillStyle = meta.accentSoft;
        ctx.fill();
        ctx.strokeStyle = meta.accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Official Boundary Vector Silhouette', mapBoxX + mapBoxW / 2, mapBoxY + mapBoxH - 14);
      ctx.textAlign = 'left';

      // Zero Fake Data Note line if awaiting data
      if (!hasData) {
        ctx.fillStyle = '#A1A1AA';
        ctx.font = '400 13.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Zero Fake Data Policy: Figures populate automatically when official DARPG Monthly State/UT reports are loaded.', 70, 502);
      }

      // Bottom Attribution Strip with Traced Pure-White '&' Logo + Public Accountability Hub + DARPG Source
      const yTop = 548;
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(64, yTop);
      ctx.lineTo(W - 64, yTop);
      ctx.stroke();

      ctx.fillStyle = 'rgba(251, 146, 60, 0.12)';
      ctx.fillRect(64, yTop + 12, 266, 36);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.42)';
      ctx.lineWidth = 1;
      ctx.strokeRect(64, yTop + 12, 266, 36);

      if (typeof Path2D !== 'undefined') {
        ctx.save();
        ctx.translate(74, yTop + 18);
        ctx.scale(0.24, 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill(new Path2D(LOGO_SVG_PATH), 'evenodd');
        ctx.restore();
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 18px Georgia, serif';
        ctx.fillText('&', 84, yTop + 36);
      }

      ctx.fillStyle = '#FAFAFA';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(SITE_NAME, 108, yTop + 35);

      ctx.fillStyle = '#D4D4D8';
      ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'right';
      const sourceText = hasData && statesMeta && statesMeta.source
        ? `Source: ${statesMeta.source}`
        : 'Source: DARPG CPGRAMS Monthly State/UT Report (Awaiting Release)';
      ctx.fillText(sourceText, W - 64, yTop + 33);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(DISCLAIMER_SHORT, 64, yTop + 64);

      const link = document.createElement('a');
      link.download = `india-map-${rec.slug}-scorecard.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast(t('pngDownloaded', 'State scorecard PNG downloaded', 'राज्य स्कोरकार्ड PNG डाउनलोड हो गया'));
    }

    // Wire 3-pill metric toggle
    metricBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-map-metric');
        if (!next || next === activeMetric || !METRIC_META[next]) return;
        activeMetric = next;
        updateMapVisuals();
      });
    });

    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    if (drawerPngBtn) {
      drawerPngBtn.addEventListener('click', () => {
        if (selectedSlug) exportStateScorecardPng(selectedSlug);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    function populatePeriodSelect() {
      if (!periodSelect) return;
      const statesMod = manifest && manifest.modules && manifest.modules.states;
      const periods = (statesMod && Array.isArray(statesMod.periods)) ? statesMod.periods : [];
      if (!periods.length) {
        periodSelect.innerHTML = `<option value="/data/states/placeholder.json">${t('periodAwaiting', 'Awaiting DARPG State Report Data', 'DARPG राज्य रिपोर्ट डेटा की प्रतीक्षा')}</option>`;
        periodSelect.disabled = true;
        return;
      }
      periodSelect.disabled = false;
      const years = statesMod.years || {};
      const yearKeys = Object.keys(years).sort((a, b) => b.localeCompare(a));
      const prevVal = periodSelect.value;
      periodSelect.innerHTML = yearKeys.map((yr) => `
        <optgroup label="${yr}">
          ${years[yr].map((p) => `<option value="${p.file}">${p.label}</option>`).join('')}
        </optgroup>
      `).join('');
      if (prevVal && [...periodSelect.options].some((o) => o.value === prevVal)) {
        periodSelect.value = prevVal;
      }
    }

    async function loadStatePeriod(fileUrl) {
      try {
        const res = await fetch(fileUrl);
        if (!res.ok) throw new Error('Failed to load state period JSON');
        statesMeta = await res.json();
        syncStatesWithFeatures(statesMeta.statesData || {});
        populateQuickSelect();
        updateMapVisuals();
        if (selectedSlug && drawer && drawer.classList.contains('open')) {
          renderDrawer(selectedSlug);
        }
      } catch {
        toast('Unable to load selected state dataset');
      }
    }

    if (periodSelect) {
      periodSelect.addEventListener('change', () => {
        if (periodSelect.value) loadStatePeriod(periodSelect.value);
      });
    }

    // Live EN / Hindi updates when top-right language switcher is toggled
    window.addEventListener('pah:langchange', () => {
      populatePeriodSelect();
      populateQuickSelect();
      updateMapVisuals();
      if (selectedSlug && drawer && drawer.classList.contains('open')) {
        renderDrawer(selectedSlug);
      }
    });

    populatePeriodSelect();
    populateQuickSelect();
    applyTransform();
    updateMapVisuals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIndiaMap);
  } else {
    initIndiaMap();
  }
})();
