/* Public Accountability Hub — RTI & Public Funds Lazy-Loaded Module (Loaded ONLY on /rti-funds/) */
(function () {
  'use strict';

  function fmtIN(n) {
    if (n === null || n === undefined || Number.isNaN(Number(n))) return '—';
    return Number(n).toLocaleString('en-IN');
  }

  function fmtPct(n) {
    if (n === null || n === undefined || Number.isNaN(Number(n))) return '—';
    return `${Number(n).toFixed(1)}%`;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
    const dict = window.PAH_I18N && window.PAH_I18N.dict && window.PAH_I18N.dict.rtiPage;
    if (dict && dict[key]) return dict[key];
    return getLang() === 'hi' ? (fallbackHi || fallbackEn) : fallbackEn;
  }

  async function initRtiFunds() {
    const root = document.getElementById('rti-funds-root');
    if (!root) return;

    const periodSelect = document.getElementById('rti-period-select');
    const statusBanner = document.getElementById('rti-status-banner');
    const tabBtns = Array.from(root.querySelectorAll('[data-rti-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-rti-panel]'));

    const cicTbody = document.getElementById('rti-cic-tbody');
    const mpladsTbody = document.getElementById('rti-mplads-tbody');

    let manifest = null;
    let activeData = null;

    function setTxt(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    function renderDataset(payload) {
      activeData = payload;
      const isLive = payload && payload.status === 'live';

      if (statusBanner) {
        statusBanner.style.display = isLive ? 'none' : 'block';
      }

      const cic = (payload && payload.cicRti && payload.cicRti.summary) || {};
      setTxt('rti-kpi-received', fmtIN(cic.requestsReceived));
      setTxt('rti-kpi-disposed', fmtIN(cic.requestsDisposed));
      setTxt('rti-kpi-rejection', fmtPct(cic.rejectionRatePct));
      setTxt('rti-kpi-pending', fmtIN(cic.secondAppealsPendingCic));

      const authorities = (payload && payload.cicRti && Array.isArray(payload.cicRti.publicAuthorities))
        ? payload.cicRti.publicAuthorities
        : [];
      if (cicTbody) {
        if (!authorities.length) {
          cicTbody.innerHTML = `<tr><td colspan="5" style="padding:26px;text-align:center;color:var(--ink-muted);">${esc(t('cicEmptyRow', 'Auto-Sync Pipeline Ready — Awaiting Verified Dataset (data/rti/placeholder.json)', 'ऑटो-सिंक पाइपलाइन तैयार — सत्यापित डेटासेट की प्रतीक्षा (data/rti/placeholder.json)'))}</td></tr>`;
        } else {
          cicTbody.innerHTML = authorities.map((row) => `
            <tr>
              <td class="sticky-col"><strong>${esc(row.authority)}</strong></td>
              <td class="num-col">${fmtIN(row.received)}</td>
              <td class="num-col">${fmtIN(row.disposed)}</td>
              <td class="num-col">${fmtPct(row.rejectionRatePct)}</td>
              <td class="num-col">${fmtIN(row.firstAppeals)}</td>
            </tr>
          `).join('');
        }
      }

      const mp = (payload && payload.mplads && payload.mplads.summary) || {};
      setTxt('mplads-kpi-allocated', fmtIN(mp.fundsAllocatedCrore));
      setTxt('mplads-kpi-released', fmtIN(mp.fundsReleasedCrore));
      setTxt('mplads-kpi-expenditure', fmtIN(mp.expenditureCrore));
      setTxt('mplads-kpi-utilization', fmtPct(mp.utilizationPct));

      const mpStates = (payload && payload.mplads && Array.isArray(payload.mplads.states))
        ? payload.mplads.states
        : [];
      if (mpladsTbody) {
        if (!mpStates.length) {
          mpladsTbody.innerHTML = `<tr><td colspan="5" style="padding:26px;text-align:center;color:var(--ink-muted);">${esc(t('mpladsEmptyRow', 'Auto-Sync Pipeline Ready — Awaiting Verified Dataset (data/rti/placeholder.json)', 'ऑटो-सिंक पाइपलाइन तैयार — सत्यापित डेटासेट की प्रतीक्षा (data/rti/placeholder.json)'))}</td></tr>`;
        } else {
          mpladsTbody.innerHTML = mpStates.map((row) => `
            <tr>
              <td class="sticky-col"><strong>${esc(row.state)}</strong></td>
              <td class="num-col">${fmtIN(row.allocatedCrore)}</td>
              <td class="num-col">${fmtIN(row.releasedCrore)}</td>
              <td class="num-col">${fmtIN(row.expenditureCrore)}</td>
              <td class="num-col">${fmtPct(row.utilizationPct)}</td>
            </tr>
          `).join('');
        }
      }
    }

    async function loadFile(fileUrl) {
      try {
        const res = await fetch(fileUrl);
        if (!res.ok) throw new Error('Failed to load RTI dataset');
        const json = await res.json();
        renderDataset(json);
      } catch {
        renderDataset(null);
      }
    }

    function populatePeriodSelect() {
      if (!periodSelect) return;
      const rtiMod = manifest && manifest.modules && manifest.modules.rti;
      const periods = (rtiMod && Array.isArray(rtiMod.periods)) ? rtiMod.periods : [];
      if (!periods.length) {
        periodSelect.innerHTML = `<option value="/data/rti/placeholder.json">${esc(t('periodAwaiting', 'Auto-Sync Pipeline Ready — Awaiting Verified Dataset', 'ऑटो-सिंक पाइपलाइन तैयार — सत्यापित डेटासेट की प्रतीक्षा'))}</option>`;
        periodSelect.disabled = true;
        return;
      }
      periodSelect.disabled = false;
      const years = rtiMod.years || {};
      const yearKeys = Object.keys(years).sort((a, b) => b.localeCompare(a));
      periodSelect.innerHTML = yearKeys.map((yr) => `
        <optgroup label="${esc(yr)}">
          ${years[yr].map((p) => `<option value="${esc(p.file)}">${esc(p.label)}</option>`).join('')}
        </optgroup>
      `).join('');
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) return;
        const target = btn.getAttribute('data-rti-tab');
        tabBtns.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        panels.forEach((p) => {
          p.style.display = p.getAttribute('data-rti-panel') === target ? 'block' : 'none';
        });
      });
    });

    if (periodSelect) {
      periodSelect.addEventListener('change', () => {
        if (periodSelect.value) loadFile(periodSelect.value);
      });
    }

    try {
      const mRes = await fetch('/data/manifest.json');
      if (mRes.ok) manifest = await mRes.json();
    } catch {
      manifest = null;
    }

    populatePeriodSelect();
    const initialFile = (manifest && manifest.modules && manifest.modules.rti && manifest.modules.rti.activeFile) || '/data/rti/placeholder.json';
    await loadFile(initialFile);

    window.addEventListener('pah:langchange', () => {
      populatePeriodSelect();
      if (activeData) renderDataset(activeData);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRtiFunds);
  } else {
    initRtiFunds();
  }
})();
