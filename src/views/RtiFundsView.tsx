import React, { useEffect, useState } from 'react';
import type { LangCode, RtiDataset } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { formatIndianNumber, loadRtiDataset } from '../lib/dataStore';
import { TrustActions } from '../components/TrustActions';
import { DirectActionHub } from '../components/DirectActionHub';

interface RtiFundsViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  rtiFile: string;
  onNotify: (msg: string) => void;
}

export const RtiFundsView: React.FC<RtiFundsViewProps> = ({
  lang,
  t,
  rtiFile,
  onNotify,
}) => {
  const [dataset, setDataset] = useState<RtiDataset | null>(null);
  const [activeTab, setActiveTab] = useState<'cic' | 'mplads'>('cic');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadRtiDataset(rtiFile)
      .then((data) => {
        if (!active) return;
        setDataset(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [rtiFile]);

  const isLive = dataset?.status === 'live';

  const fmtOrPending = (val: number | null | undefined, suffix = '') => {
    if (val === null || val === undefined) return t.common.awaitingDataset;
    return `${formatIndianNumber(val)}${suffix}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            {t.rti.kicker}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.rti.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.rti.subtitle}</p>
        </div>

        <TrustActions
          lang={lang}
          t={t}
          periodLabel={dataset?.reportPeriod || 'Sync Ready'}
          reportNumber={null}
          sourceUrl={activeTab === 'cic' ? 'https://cic.gov.in/' : 'https://mplads.mospi.gov.in/'}
          onNotify={onNotify}
        />
      </div>

      {/* Zero Fake Data Banner */}
      {!isLive && (
        <div className="rounded-lg bg-[#141417] border border-[#F59E0B]/40 p-4 space-y-1">
          <p className="text-xs font-semibold text-[#F59E0B]">{t.rti.awaitingBannerTitle}</p>
          <p className="text-xs text-[#D4D4D8] leading-relaxed">{t.rti.awaitingBannerDesc}</p>
        </div>
      )}

      {/* Module Switcher: CIC RTI vs MPLADS Public Funds */}
      <div className="inline-flex rounded-md bg-[#141417] border border-[#27272A] p-1 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('cic')}
          className={`px-4 min-h-[42px] rounded text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'cic'
              ? 'bg-[#F59E0B] text-[#09090B]'
              : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
          }`}
        >
          {t.rti.tabCic}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('mplads')}
          className={`px-4 min-h-[42px] rounded text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'mplads'
              ? 'bg-[#F59E0B] text-[#09090B]'
              : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
          }`}
        >
          {t.rti.tabMplads}
        </button>
      </div>

      {loading ? (
        <div className="rounded-lg bg-[#141417] border border-[#27272A] p-10 text-center text-sm text-[#A1A1AA]">
          {t.common.loadingView}
        </div>
      ) : activeTab === 'cic' ? (
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-[#FAFAFA]">{t.rti.cicTitle}</h2>
            <p className="text-xs text-[#A1A1AA]">{t.rti.cicDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: t.rti.kpiRtiReceived, val: fmtOrPending(dataset?.cicRti.summary.requestsReceived) },
              { label: t.rti.kpiRtiDisposed, val: fmtOrPending(dataset?.cicRti.summary.requestsDisposed) },
              { label: t.rti.kpiRtiRejection, val: fmtOrPending(dataset?.cicRti.summary.rejectionRatePct, '%') },
              { label: t.rti.kpiRtiPending, val: fmtOrPending(dataset?.cicRti.summary.secondAppealsPendingCic) },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg bg-[#141417] border border-[#27272A] p-4 space-y-2"
              >
                <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
                  {kpi.label}
                </span>
                <span
                  className={`block font-mono font-semibold tabular-nums ${
                    isLive ? 'text-2xl text-[#FAFAFA]' : 'text-sm text-[#71717A]'
                  }`}
                >
                  {kpi.val}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#27272A] flex items-center justify-between">
              <h3 className="font-serif text-base font-semibold text-[#FAFAFA]">
                {t.rti.cicTableTitle}
              </h3>
              <span className="md:hidden text-[11px] font-mono text-[#F59E0B]">
                {t.common.swipeTableHint}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase text-[#A1A1AA]">
                    <th className="py-3 px-4">{t.rti.cicColAuth}</th>
                    <th className="py-3 px-4 text-right">{t.rti.cicColRec}</th>
                    <th className="py-3 px-4 text-right">{t.rti.cicColDisp}</th>
                    <th className="py-3 px-4 text-right">{t.rti.cicColRej}</th>
                    <th className="py-3 px-4 text-right">{t.rti.cicColApp}</th>
                  </tr>
                </thead>
                <tbody>
                  {dataset && dataset.cicRti.publicAuthorities.length > 0 ? (
                    dataset.cicRti.publicAuthorities.map((row) => (
                      <tr key={row.authority} className="border-t border-[#27272A]/80 text-sm">
                        <td className="py-3 px-4 text-[#FAFAFA]">{row.authority}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.received)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.disposed)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {row.rejectionRatePct.toFixed(1)}%
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.firstAppeals)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-10 px-4 text-center text-xs text-[#A1A1AA]">
                        {t.common.awaitingDataset}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : (
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-[#FAFAFA]">{t.rti.mpladsTitle}</h2>
            <p className="text-xs text-[#A1A1AA]">{t.rti.mpladsDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: t.rti.kpiAllocated, val: fmtOrPending(dataset?.mplads.summary.fundsAllocatedCrore) },
              { label: t.rti.kpiReleased, val: fmtOrPending(dataset?.mplads.summary.fundsReleasedCrore) },
              { label: t.rti.kpiExpenditure, val: fmtOrPending(dataset?.mplads.summary.expenditureCrore) },
              { label: t.rti.kpiUtilization, val: fmtOrPending(dataset?.mplads.summary.utilizationPct, '%') },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg bg-[#141417] border border-[#27272A] p-4 space-y-2"
              >
                <span className="block text-[11px] font-mono uppercase text-[#A1A1AA]">
                  {kpi.label}
                </span>
                <span
                  className={`block font-mono font-semibold tabular-nums ${
                    isLive ? 'text-2xl text-[#FAFAFA]' : 'text-sm text-[#71717A]'
                  }`}
                >
                  {kpi.val}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#27272A] flex items-center justify-between">
              <h3 className="font-serif text-base font-semibold text-[#FAFAFA]">
                {t.rti.mpladsTableTitle}
              </h3>
              <span className="md:hidden text-[11px] font-mono text-[#F59E0B]">
                {t.common.swipeTableHint}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase text-[#A1A1AA]">
                    <th className="py-3 px-4">{t.rti.mpladsColState}</th>
                    <th className="py-3 px-4 text-right">{t.rti.mpladsColAlloc}</th>
                    <th className="py-3 px-4 text-right">{t.rti.mpladsColRel}</th>
                    <th className="py-3 px-4 text-right">{t.rti.mpladsColExp}</th>
                    <th className="py-3 px-4 text-right">{t.rti.mpladsColUtil}</th>
                  </tr>
                </thead>
                <tbody>
                  {dataset && dataset.mplads.states.length > 0 ? (
                    dataset.mplads.states.map((row) => (
                      <tr key={row.state} className="border-t border-[#27272A]/80 text-sm">
                        <td className="py-3 px-4 text-[#FAFAFA]">{row.state}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.allocatedCrore)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.releasedCrore)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {formatIndianNumber(row.expenditureCrore)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {row.utilizationPct.toFixed(1)}%
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-10 px-4 text-center text-xs text-[#A1A1AA]">
                        {t.common.awaitingDataset}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Pipeline Transparency Card */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-1.5">
        <h3 className="text-sm font-semibold text-[#FAFAFA]">{t.rti.pipelineTitle}</h3>
        <p className="text-xs text-[#A1A1AA] leading-relaxed">{t.rti.pipelineDesc}</p>
      </section>

      <DirectActionHub lang={lang} t={t} filterCategories={['rti', 'funds', 'reports']} />
    </div>
  );
};
