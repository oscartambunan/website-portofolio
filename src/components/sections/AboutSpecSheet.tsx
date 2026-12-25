'use client';

import { ArrowLeft, PieChart, X } from 'lucide-react';
import {
  INFRA_SHEETS,
  ASSET_ALLOCATIONS,
  assetPieGradient,
  type CardId,
} from '@/data/infrastructure';
import { useLanguage } from '@/context/LanguageContext';

interface AboutSpecSheetProps {
  selectedId: CardId;
  onClose: () => void;
  cardPreview: React.ReactNode;
}

export default function AboutSpecSheet({
  selectedId,
  onClose,
  cardPreview,
}: AboutSpecSheetProps) {
  const { t } = useLanguage();
  const sheet = INFRA_SHEETS[selectedId];

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-9 items-start w-full animate-fadeIn">
      {/* Left Column: Selected Card + Allocation Chart (Sticky, no scroll trap) */}
      <div className="w-full lg:w-[370px] xl:w-[410px] shrink-0 lg:sticky lg:top-24">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-white hover:text-white bg-[#111114] hover:bg-blue-500 border border-blue-200/[0.16] hover:border-blue-400 px-4 py-2 rounded-full transition-colors mb-4 cursor-pointer group whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>{t('Kembali ke Semua Kartu', 'Back to All Cards')}</span>
        </button>

        {cardPreview}

        {selectedId === 'asset' && (
          <div className="mt-5 rounded-2xl border border-blue-200/[0.12] bg-[#111114] p-5 relative overflow-hidden">
            <div className="flex items-center gap-2 pb-3 mb-3 border-b border-blue-200/[0.1]">
              <PieChart className="w-4 h-4 text-blue-300" />
              <span className="text-sm font-bold text-white tracking-tight">
                Portfolio Allocation Chart
              </span>
            </div>

            <div className="flex justify-center items-center py-2.5">
              <div
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full shadow-md border border-white/[0.14] transition-transform duration-300 hover:scale-[1.03]"
                style={{ background: assetPieGradient }}
              />
            </div>

            <div className="mt-3 pt-3 border-t border-white/[0.09] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.09] text-[10px] font-sans text-slate-300 uppercase tracking-wider">
                    <th scope="col" className="pb-2 font-semibold text-slate-300">
                      {t('Kelas Aset', 'Asset Class')}
                    </th>
                    <th scope="col" className="pb-2 font-semibold text-slate-300 text-right">
                      {t('Alokasi', 'Allocation')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {ASSET_ALLOCATIONS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.04] transition-colors">
                      <td className="py-2 pr-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-slate-200 text-xs truncate font-medium">
                            {item.label}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 pl-2 text-right">
                        <span className="font-sans tabular-nums font-bold text-white text-xs">
                          {item.percent}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Specification Sheet (Natural page scroll, zero scroll trap!) */}
      <div className="flex-1 min-w-0 w-full bg-[#111114] border border-blue-200/[0.12] rounded-2xl p-5 sm:p-8">
        <div className="pb-5 border-b border-blue-200/[0.1] flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              {sheet.sheetTitle}
            </h2>
            {sheet.sheetSubtitle && (
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                {sheet.sheetSubtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#050506] hover:bg-blue-500 border border-blue-200/[0.15] hover:border-blue-400 text-slate-200 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label="Tutup Lembar Spesifikasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-8">
          {sheet.sections.map((section, sIdx) => (
            <div key={sIdx}>
              <h3 className="text-base sm:text-lg font-bold text-white mb-3 tracking-tight">
                {section.title}
              </h3>

              <div className="overflow-x-auto rounded-xl border border-blue-200/[0.1] bg-[#050506]/60">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.09] text-[11px] font-sans text-slate-300 uppercase tracking-wider bg-white/[0.03]">
                      <th scope="col" className="py-3 px-4 font-semibold text-slate-300">
                        {t('Parameter / Komponen', 'Parameter / Component')}
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 font-semibold text-slate-300 text-right sm:text-left"
                      >
                        {t('Nilai Spesifikasi', 'Specification Value')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {section.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3 px-4 text-xs sm:text-sm font-semibold text-white">
                          {row.label}
                        </td>
                        <td className="py-3 px-4 text-xs sm:text-sm font-sans text-slate-200 font-medium text-right sm:text-left">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
