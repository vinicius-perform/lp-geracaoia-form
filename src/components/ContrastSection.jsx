import React from 'react';
import { Check, X, Sparkles } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    criterio: 'Peso no caixa',
    agencia: '~R$ 3.000 a R$ 15.000+/mês',
    clt: '~R$ 15.000 a R$ 30.000+/mês',
    geracao: 'Menos que 1 estagiário',
  },
  {
    criterio: 'Entrega',
    agencia: 'Dias ou semanas para aprovar',
    clt: 'Depende de agenda e humor',
    geracao: 'Minutos, 24h por dia',
  },
  {
    criterio: 'Risco trabalhista',
    agencia: 'Contrato com multa',
    clt: 'Férias, atestados e turnover',
    geracao: 'Zero burocracia',
  },
  {
    criterio: 'Controle',
    agencia: 'Caixa preta',
    clt: 'Alto custo de gestão e cobrança',
    geracao: 'Na sua mão, centralizado',
  },
];

export function ContrastSection({ onScrollToForm }) {
  return (
    <section
      id="contraste"
      className="cv-auto relative border-t border-[#161616]/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#161616]/10 bg-white px-3.5 py-1 text-[11px] font-mono font-semibold tracking-[0.08em] text-[#57564F] uppercase shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#161616]" />
            A MATEMÁTICA DA FOLHA
          </div>

          <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#161616] sm:text-[2.25rem] lg:text-[2.6rem]">
            Quanto do seu faturamento está indo para o ralo todo mês só para manter a operação
            de pé?
          </h2>

          <p className="mx-auto mt-4 max-w-[640px] text-[15.5px] leading-[1.6] text-[#57564F] sm:text-[17px]">
            Enquanto você banca encargos, férias e atrasos, empresas mais enxutas já estão
            operando com IA e colocando o lucro no bolso.
          </p>
        </div>

        {/* Desktop & Tablet Architectural Comparison Table */}
        <div className="mt-10 hidden md:block lg:mt-12">
          <div className="overflow-hidden rounded-[24px] border border-[#E3E2DA] bg-white shadow-editorial">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3E2DA]">
                  <th className="w-[18%] px-6 py-5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#6E6D65] uppercase">
                    Critério
                  </th>
                  <th className="w-[25%] px-5 py-5 text-[14.5px] font-bold text-[#57564F]">
                    Agência Tradicional
                  </th>
                  <th className="w-[26%] px-5 py-5 text-[14.5px] font-bold text-[#57564F]">
                    Time Interno CLT
                  </th>
                  <th className="relative w-[31%] border-l border-[#F4D647]/60 bg-[#FBF3C8] px-5 py-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[15px] font-extrabold tracking-tight whitespace-nowrap text-[#161616]">
                        Sua Operação com IA
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#161616] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider whitespace-nowrap text-[#F4D647]">
                        <Sparkles className="h-2.5 w-2.5 shrink-0" />
                        SOB MEDIDA
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#ECEBE4]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.criterio}
                    className="group transition-colors hover:bg-[#FAF9F6]"
                  >
                    <td className="px-6 py-5 font-display text-[14.5px] font-bold text-[#161616]">
                      {row.criterio}
                    </td>

                    <td className="px-6 py-5 text-[14px] text-[#57564F]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 ring-1 ring-red-100">
                          <X className="h-3 w-3 stroke-[2.6]" />
                        </span>
                        <span className="leading-snug">{row.agencia}</span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-[14px] text-[#57564F]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 ring-1 ring-red-100">
                          <X className="h-3 w-3 stroke-[2.6]" />
                        </span>
                        <span className="leading-snug">{row.clt}</span>
                      </div>
                    </td>

                    <td className="border-l border-[#F4D647]/60 bg-[#FBF3C8]/85 px-6 py-5 text-[14.5px] font-bold text-[#161616] transition-colors group-hover:bg-[#FBF3C8]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[#F4D647]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className="leading-snug">{row.geracao}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card Comparison View (Zero Horizontal Scroll Friction) */}
        <div className="mt-8 space-y-4 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.criterio}
              className="overflow-hidden rounded-2xl border border-[#E3E2DA] bg-white shadow-[0_6px_20px_-10px_rgba(22,22,22,0.08)]"
            >
              <div className="border-b border-[#ECEBE4] bg-[#F8F8F5] px-4 py-2.5">
                <span className="font-display text-[13.5px] font-extrabold tracking-tight text-[#161616]">
                  {row.criterio}
                </span>
              </div>

              <div className="divide-y divide-[#F1F1EE]">
                <div className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
                  <span className="shrink-0 font-medium text-[#6E6D65]">Agência Tradicional</span>
                  <span className="flex items-center justify-end gap-2 text-right text-[#57564F]">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 ring-1 ring-red-100">
                      <X className="h-3 w-3 stroke-[2.6]" />
                    </span>
                    <span className="leading-snug">{row.agencia}</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
                  <span className="shrink-0 font-medium text-[#6E6D65]">Time Interno CLT</span>
                  <span className="flex items-center justify-end gap-2 text-right text-[#57564F]">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 ring-1 ring-red-100">
                      <X className="h-3 w-3 stroke-[2.6]" />
                    </span>
                    <span className="leading-snug">{row.clt}</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 bg-[#FBF3C8] px-4 py-3.5 text-[13.5px]">
                  <span className="shrink-0 font-display font-extrabold text-[#161616]">
                    Sua Operação com IA
                  </span>
                  <span className="flex items-center justify-end gap-2 text-right font-bold text-[#161616]">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[#F4D647]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug">{row.geracao}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Anchor CTA back to Form */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onScrollToForm}
            className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#161616] px-7 py-4 text-[13.5px] font-bold tracking-[0.03em] text-white shadow-[0_14px_30px_-10px_rgba(22,22,22,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#242421] active:translate-y-0 sm:text-[14px]"
          >
            <span className="text-[#F4D647] transition-transform duration-200 group-hover:-translate-y-0.5">
              ↑
            </span>
            <span>QUERO CORTAR MINHA FOLHA E APLICAR</span>
          </button>
        </div>
      </div>
    </section>
  );
}
