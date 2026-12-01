import React from 'react';
import type { LangCode } from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import { bilingualTerm, GRAI_DIMENSIONS, GRAI_INDICATORS } from '../i18n/glossary';
import { TrustActions } from '../components/TrustActions';
import { DirectActionHub } from '../components/DirectActionHub';

interface MethodologyViewProps {
  lang: LangCode;
  t: TranslationDictionary;
  periodLabel: string;
  reportNumber: number | null | undefined;
  onNotify: (msg: string) => void;
}

export const MethodologyView: React.FC<MethodologyViewProps> = ({
  lang,
  t,
  periodLabel,
  reportNumber,
  onNotify,
}) => {
  const dimNameMap = new Map(
    GRAI_DIMENSIONS.map((d) => [d.key, lang === 'hi' ? d.hiShort : d.enShort])
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            {t.methodology.kicker}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
            {t.methodology.title}
          </h1>
          <p className="text-sm text-[#A1A1AA]">{t.methodology.subtitle}</p>
        </div>

        <TrustActions
          lang={lang}
          t={t}
          periodLabel={periodLabel}
          reportNumber={reportNumber}
          onNotify={onNotify}
        />
      </div>

      {/* Three Official July 2026 Methodological Caveats */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-[#FAFAFA]">
          {t.methodology.caveatsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#F59E0B]">
              {t.methodology.caveatNormTitle}
            </h3>
            <p className="text-xs text-[#D4D4D8] leading-relaxed">
              {t.methodology.caveatNormDesc}
            </p>
          </div>
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#F59E0B]">
              {t.methodology.caveatFeedbackTitle}
            </h3>
            <p className="text-xs text-[#D4D4D8] leading-relaxed">
              {t.methodology.caveatFeedbackDesc}
            </p>
          </div>
          <div className="rounded-lg bg-[#141417] border border-[#27272A] p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#F59E0B]">
              {t.methodology.caveat21Title}
            </h3>
            <p className="text-xs text-[#D4D4D8] leading-relaxed">
              {t.methodology.caveat21Desc}
            </p>
          </div>
        </div>
      </section>

      {/* Complete 11-Indicator Formula Matrix */}
      <section className="rounded-lg bg-[#141417] border border-[#27272A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#27272A] flex items-center justify-between">
          <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FAFAFA]">
            {t.methodology.formulaTitle}
          </h2>
          <span className="md:hidden text-[11px] font-mono text-[#F59E0B]">
            {t.common.swipeTableHint}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-[#09090B] border-b border-[#27272A] text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                <th className="py-3 px-4">{t.methodology.colNo}</th>
                <th className="py-3 px-4">{t.methodology.colDim}</th>
                <th className="py-3 px-4">{t.methodology.colIndicator}</th>
                <th className="py-3 px-4">{t.methodology.colPolarity}</th>
                <th className="py-3 px-4 text-right">{t.methodology.colWeight}</th>
                <th className="py-3 px-4">{t.methodology.colFormula}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/80 text-sm">
              {GRAI_INDICATORS.map((ind) => (
                <tr key={ind.id} className="hover:bg-[#1C1C21]">
                  <td className="py-3 px-4 font-mono text-xs text-[#71717A]">{ind.id}</td>
                  <td className="py-3 px-4 text-xs font-mono text-[#F59E0B]">
                    {dimNameMap.get(ind.dimension)}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#FAFAFA]">
                    {bilingualTerm(ind.en, ind.hi, lang)}
                  </td>
                  <td className="py-3 px-4 text-xs font-mono">
                    <span
                      className={
                        ind.polarity === 'Positive' ? 'text-[#34D399]' : 'text-[#FB7185]'
                      }
                    >
                      {ind.polarity === 'Positive'
                        ? t.methodology.positive
                        : t.methodology.negative}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#FAFAFA]">
                    {ind.weight}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#A1A1AA]">
                    {lang === 'hi' ? ind.formulaHi : ind.formulaEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DirectActionHub lang={lang} t={t} />
    </div>
  );
};
