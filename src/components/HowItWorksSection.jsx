import React from 'react';
import { Send, Check, Sparkles, SlidersHorizontal, ClipboardList } from 'lucide-react';

function DiagnosticPreview() {
  return (
    <div className="flex h-[176px] flex-col justify-between rounded-2xl border border-[#ECEBE4] bg-[#F7F7F4] p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#6E6D65] uppercase">
          <ClipboardList className="h-3 w-3 text-[#161616]" />
          MAPEAMENTO DA FOLHA
        </span>
        <span className="rounded-full bg-[#FBF3C8] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#161616]">
          ETAPA 01
        </span>
      </div>

      <div className="space-y-1.5">
        {[
          { label: 'Gargalos comerciais', tag: 'Mapeado' },
          { label: 'Rotinas de folha', tag: 'Identificado' },
          { label: 'Agentes sob medida', tag: 'Aprovado' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-[#E3E2DA] bg-white px-3 py-1.5 shadow-[0_2px_8px_rgba(22,22,22,0.03)]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F4D647] text-[#161616]">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span className="truncate text-[11.5px] font-medium text-[#161616]">
                {item.label}
              </span>
            </div>
            <span className="ml-2 shrink-0 font-mono text-[9.5px] font-semibold text-[#6E6D65]">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ImplementationPreview() {
  return (
    <div className="flex h-[176px] flex-col justify-between rounded-2xl border border-[#292926] bg-[#161616] p-4 text-white">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4D647] px-2.5 py-0.5 text-[10.5px] font-bold text-[#161616]">
          <SlidersHorizontal className="h-2.5 w-2.5" />
          <span>Sob Medida</span>
        </div>
        <span className="font-mono text-[10px] text-white/55">TREINAMENTO</span>
      </div>

      <div className="space-y-1.5">
        {[
          { name: 'Ofertas & posicionamento', status: 'Treinado' },
          { name: 'Tom de voz & copy da marca', status: 'Configurado' },
          { name: 'Processos & fluxos internos', status: 'Integrado' },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4D647]" />
              <span className="truncate text-[11.5px] font-medium text-white">{item.name}</span>
            </div>
            <span className="ml-2 shrink-0 font-mono text-[9.5px] text-emerald-400">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommandPreview() {
  return (
    <div className="flex h-[176px] flex-col justify-between rounded-2xl border border-[#F4D647]/60 bg-[#FBF3C8]/65 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider text-[#161616] uppercase">
          <Sparkles className="h-3 w-3" />
          OPERAÇÃO PRONTA
        </span>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[9.5px] font-bold text-emerald-800">
          EM MINUTOS
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#161616]/10 bg-white px-3 py-2 shadow-[0_2px_8px_rgba(22,22,22,0.04)]">
          <span className="truncate text-[11.5px] font-medium text-[#161616]">
            “Crie a campanha de vendas do mês”
          </span>
          <span className="inline-flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md bg-[#161616] text-[#F4D647]">
            <Send className="h-2.5 w-2.5" />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#161616]/[0.07] bg-white px-3 py-2 shadow-[0_2px_8px_rgba(22,22,22,0.04)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[#F4D647]">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            <span className="truncate text-[11.5px] font-semibold text-[#161616]">
              Plano e anúncios entregues
            </span>
          </div>
          <span className="ml-2 shrink-0 font-mono text-[10px] font-semibold text-emerald-700">
            Pronto
          </span>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    step: 'PASSO 01',
    title: 'Diagnóstico e Mapeamento',
    description:
      'Entendemos sua empresa, seus gargalos e quais tarefas hoje consomem sua folha salarial.',
    Preview: DiagnosticPreview,
  },
  {
    step: 'PASSO 02',
    title: 'Implementação Personalizada',
    description:
      'Nossa equipe configura e treina os agentes de IA com as informações, ofertas e processos do seu negócio.',
    Preview: ImplementationPreview,
  },
  {
    step: 'PASSO 03',
    title: 'Você comanda em minutos',
    description:
      'Tudo pronto para rodar. Você escreve o objetivo e sua nova operação entrega o resultado pronto.',
    Preview: CommandPreview,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="cv-auto relative border-t border-[#161616]/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#161616]/10 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#57564F] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#161616]" />
            COMO FUNCIONA A IMPLEMENTAÇÃO
          </div>
          <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#161616] sm:text-[2.25rem] lg:text-[2.55rem]">
            Você não precisa de um “especialista em IA” na folha para operar isso.
          </h2>
        </div>

        {/* 3 Horizontal Steps */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-3">
          {STEPS.map(({ step, title, description, Preview }) => (
            <div
              key={step}
              className="group flex flex-col rounded-[22px] border border-[#E3E2DA] bg-white p-5 shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-[#161616]/20 sm:p-6"
            >
              <Preview />

              <div className="mt-5 flex flex-1 flex-col">
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#6E6D65] uppercase">
                  {step}
                </span>
                <h3 className="mt-1.5 font-display text-[1.2rem] font-extrabold tracking-[-0.02em] text-[#161616]">
                  {title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#57564F]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
