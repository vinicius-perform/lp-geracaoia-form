import React from 'react';
import { Compass, PenTool, TrendingUp, Cpu, Sparkles } from 'lucide-react';

const NUCLEI = [
  {
    number: '01',
    title: '1. Núcleo de Estratégia',
    description:
      'Diagnóstico de mercado, oferta, posicionamento e plano de ataque para você parar de pagar consultor caro que só entrega PDF.',
    icon: Compass,
    iconBoxClass: 'bg-[#F4D647] text-[#161616]',
    replaces: 'Consultoria & Head de Marketing',
    agents: [
      'Estrategista Geral',
      'Pesquisa de Mercado',
      'Arquiteto de Oferta',
      'Posicionamento',
    ],
  },
  {
    number: '02',
    title: '2. Núcleo de Conteúdo & Copy',
    description:
      'Roteiros de Reels, anúncios que convertem, páginas de venda e calendários prontos — sem precisar de social media ou redator.',
    icon: PenTool,
    iconBoxClass: 'bg-[#161616] text-[#F4D647]',
    replaces: 'Copywriter & Social Media',
    agents: [
      'Copywriter Direct Response',
      'Roteirista de Reels',
      'Social Media & Calendário',
      'Páginas de Venda',
    ],
  },
  {
    number: '03',
    title: '3. Núcleo de Performance',
    description:
      'Estruturação de campanhas, análise de métricas e otimização de verba para parar de queimar dinheiro no tráfego.',
    icon: TrendingUp,
    iconBoxClass: 'bg-[#292926] text-[#F8DC60]',
    replaces: 'Gestor de Tráfego & Analista BI',
    agents: [
      'Gestor de Tráfego',
      'Analista de Métricas',
      'Otimizador de Verba',
      'Especialista em Funil',
    ],
  },
  {
    number: '04',
    title: '4. Núcleo de Operação',
    description:
      'Automação de atendimento, processos comerciais e relatórios executivos sem depender de assistente ou planilha manual.',
    icon: Cpu,
    iconBoxClass: 'bg-[#FBF3C8] text-[#161616] ring-1 ring-[#F4D647]',
    replaces: 'Assistente & Ops Comercial',
    agents: [
      'Automação Comercial',
      'Processos & Playbooks',
      'Relatórios Executivos',
    ],
  },
];

export function SpecialistsSection() {
  return (
    <section
      id="especialistas"
      className="cv-auto relative border-t border-[#161616]/[0.06] bg-[#EAEAE5]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[700px]">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#161616]/10 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#57564F] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4D647] ring-1 ring-[#161616]/20" />
              ARQUITETURA PERSONALIZADA
            </div>
            <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#161616] sm:text-[2.25rem] lg:text-[2.55rem]">
              Desenhamos os agentes exatos que a sua folha salarial precisa substituir:
            </h2>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#E3E2DA] bg-white px-4 py-2.5 shadow-[0_2px_10px_rgba(22,22,22,0.03)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4D647] text-[#161616]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="text-left leading-tight">
              <div className="text-[12.5px] font-bold text-[#161616]">Estrutura 100% sob medida</div>
              <div className="text-[11px] text-[#6E6D65]">Ativada conforme o seu gargalo</div>
            </div>
          </div>
        </div>

        {/* 2x2 Bento Grid on Desktop */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
          {NUCLEI.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#E3E2DA] bg-white p-6 shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-[#161616]/20 hover:shadow-[0_22px_45px_-20px_rgba(22,22,22,0.14)] sm:p-7"
              >
                {/* Top subtle yellow highlight on hover */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F4D647] via-[#F8DC60] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-[1.04] ${item.iconBoxClass}`}
                    >
                      <Icon className="h-5.5 w-5.5 stroke-[2]" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[#E3E2DA] bg-[#F8F8F5] px-2.5 py-1 text-[11px] font-medium text-[#57564F]">
                        Substitui: <strong className="font-semibold text-[#161616]">{item.replaces}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Title & Exact Copy */}
                  <h3 className="mt-5 font-display text-[1.25rem] font-extrabold tracking-[-0.025em] text-[#161616] sm:text-[1.35rem]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#57564F] sm:text-[15.5px]">
                    {item.description}
                  </p>
                </div>

                {/* Specialist Chips Strip (Examples of custom agents per nucleus) */}
                <div className="mt-6 border-t border-[#F1F1EE] pt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#6E6D65] uppercase">
                      Exemplos de agentes
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-[#161616]">
                      Personalizável
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.agents.map((agent) => (
                      <span
                        key={agent}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECEBE4] bg-[#F8F8F5] px-2.5 py-1 text-[12px] font-medium text-[#161616] transition-colors group-hover:border-[#F4D647]/60 group-hover:bg-[#FBF3C8]/50"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#161616]" />
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Customization Clarity Note */}
        <div className="mt-7 flex justify-center">
          <div className="inline-flex max-w-[760px] items-start gap-3 rounded-2xl border border-[#E3E2DA] bg-white/90 px-5 py-3.5 text-left shadow-[0_4px_16px_-8px_rgba(22,22,22,0.06)] sm:items-center">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FBF3C8] text-[#161616] ring-1 ring-[#F4D647] sm:mt-0">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <p className="text-[13.5px] leading-[1.55] text-[#57564F]">
              <strong className="font-semibold text-[#161616]">
                Os agentes acima são a base mais comum.
              </strong>{' '}
              Na implementação, ativamos exatamente as funções que fazem sentido para o seu
              gargalo atual.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
