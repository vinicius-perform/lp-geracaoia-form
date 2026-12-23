import React, { useState } from 'react';
import { Plus, Minus, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';

const FAQ_ITEMS = [
  {
    question: 'Como sei quantos agentes vou precisar?',
    answer:
      'Você não precisa se preocupar com isso. No diagnóstico após a aplicação, mapeamos seus processos e desenhamos a estrutura exata de agentes para a sua operação.',
  },
  {
    question: 'Preciso saber criar prompts complexos?',
    answer:
      'Não. A equipe já vem treinada com processos prontos. Você fala como falaria com um funcionário.',
  },
  {
    question: 'Isso substitui mesmo uma agência ou funcionário?',
    answer:
      'Na maioria das operações, sim — principalmente na parte de estratégia, copy, planejamento e análise diária, reduzindo drasticamente a necessidade de contratar mais gente.',
  },
  {
    question: 'Funciona para o meu nicho?',
    answer:
      'Sim. O sistema se adapta ao seu produto, público e oferta em minutos — ideal para serviços, clínicas, agências, e-commerce e infoprodutos.',
  },
  {
    question: 'Qual o valor?',
    answer:
      'Os planos variam conforme o tamanho da sua operação e o volume de uso. Na etapa de análise após o formulário, mostramos exatamente o plano que faz mais sentido para o seu bolso.',
  },
];

export function FaqSection({ onScrollToForm }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="duvidas"
      className="cv-auto relative border-t border-[#161616]/[0.06] bg-[#EAEAE5]/55 pt-16 pb-10 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#161616]/10 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#57564F] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4D647] ring-1 ring-[#161616]/20" />
            QUEBRA DE OBJEÇÕES
          </div>
          <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#161616] sm:text-[2.2rem] lg:text-[2.45rem]">
            Antes de aplicar, tire suas dúvidas:
          </h2>
        </div>

        {/* Accordion */}
        <div className="mt-9 space-y-3 sm:mt-10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? 'border-[#161616]/20 shadow-editorial'
                    : 'border-[#E3E2DA] hover:border-[#161616]/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-[15.5px] font-bold tracking-[-0.015em] text-[#161616] sm:text-[16.5px]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? 'bg-[#F4D647] text-[#161616]'
                        : 'bg-[#F1F1EE] text-[#57564F]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#F1F1EE] px-5 pt-3.5 pb-5 text-[14.5px] leading-[1.65] text-[#57564F] sm:px-6 sm:text-[15.5px]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* High-Contrast Dark Editorial Final CTA Card (Brand #161616 + #F4D647) */}
        <div className="relative mt-12 overflow-hidden rounded-[26px] border border-[#292926] bg-[#161616] px-6 py-10 text-center text-white shadow-[0_28px_60px_-24px_rgba(22,22,22,0.55)] sm:mt-14 sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse, rgba(244,214,71,0.24) 0%, rgba(244,214,71,0.08) 45%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[580px]">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#F4D647] uppercase">
              PRÓXIMO PASSO · 60 SEGUNDOS
            </div>
            <h3 className="font-display text-[1.45rem] font-extrabold leading-[1.18] tracking-[-0.025em] text-white sm:text-[1.85rem]">
              Pronto para trocar uma folha inchada por agentes de IA sob medida operando 24h?
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/70 sm:text-[15.5px]">
              Preencha a aplicação acima para realizarmos seu diagnóstico gratuito e desenharmos
              a estrutura ideal para o seu caixa.
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={onScrollToForm}
                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#F4D647] px-7 py-4 text-[13.5px] font-extrabold tracking-[0.03em] text-[#161616] shadow-[0_14px_32px_-8px_rgba(244,214,71,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8DC60] active:translate-y-0 sm:text-[14.5px]"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  ↑
                </span>
                <span>VOLTAR E PREENCHER APLICAÇÃO</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Minimalist Footer */}
      <footer className="mx-auto mt-14 max-w-[1160px] border-t border-[#161616]/[0.08] px-4 pt-7 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <BrandMark size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[#6E6D65]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#161616]" />
              Dados criptografados e protegidos
            </span>
            <span>© {new Date().getFullYear()} Geração de IA. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
