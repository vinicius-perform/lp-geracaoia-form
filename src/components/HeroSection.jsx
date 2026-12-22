import React from 'react';
import {
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  Compass,
  PenTool,
  TrendingUp,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MultiStepForm } from './MultiStepForm';

const HERO_BULLETS = [
  'Zero encargos trabalhistas, férias ou turnover',
  'Implementação sob medida para o seu modelo de negócio',
  'Operação 24h por dia em um único lugar',
];

const LIVE_AGENTS = [
  {
    role: 'Estrategista',
    detail: 'Plano pronto',
    time: '2 min',
    icon: Compass,
    active: false,
  },
  {
    role: 'Copywriter',
    detail: 'Anúncios prontos',
    time: '3 min',
    icon: PenTool,
    active: false,
  },
  {
    role: 'Performance',
    detail: 'Otimizando',
    time: 'Agora',
    icon: TrendingUp,
    active: true,
  },
];

export function HeroSection({ formRef, nameInputRef, pulseForm, onScrollToForm }) {
  return (
    <header id="topo" className="relative overflow-x-clip">
      {/* Architectural Background Grid + Sculptural Illuminated Tiles + Warm Brand Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-arch-grid mask-radial-fade opacity-90" />

        {/* Subtle illuminated architectural tiles echoing modern SaaS grid craft */}
        <div className="absolute top-[112px] left-[8%] hidden h-14 w-14 rounded-sm bg-white/55 lg:block" />
        <div className="absolute top-[224px] left-[4%] hidden h-14 w-14 rounded-sm bg-[#FBF3C8]/65 lg:block" />
        <div className="absolute top-[168px] left-[44%] hidden h-14 w-14 rounded-sm bg-white/60 lg:block" />
        <div className="absolute top-[448px] left-[36%] hidden h-14 w-14 rounded-sm bg-[#FBF3C8]/55 lg:block" />
        <div className="absolute top-[112px] right-[7%] hidden h-14 w-14 rounded-sm bg-[#F4D647]/20 lg:block" />

        {/* Layered warm ambient aura */}
        <div className="absolute -top-28 right-[-4%] h-[580px] w-[580px] rounded-full bg-[#F4D647]/30 blur-[120px]" />
        <div className="absolute top-36 left-[-8%] h-[420px] w-[420px] rounded-full bg-white/80 blur-[100px]" />
        <div className="absolute right-[24%] bottom-0 h-[260px] w-[420px] rounded-full bg-[#FBF3C8]/75 blur-[95px]" />
      </div>

      {/* Minimalist Direct-Traffic Header */}
      <div className="relative z-20 border-b border-[#161616]/[0.07] bg-[#F1F1EE]/82 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#topo" aria-label="Geração de IA — Início">
            <BrandMark />
          </a>

          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#161616]/[0.08] bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#57564F] shadow-[0_2px_8px_rgba(22,22,22,0.03)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>Implementação sob medida para empresas</span>
            </div>

            <button
              type="button"
              onClick={onScrollToForm}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161616] px-4 py-2 text-xs font-semibold tracking-tight text-white shadow-[0_4px_12px_rgba(22,22,22,0.18)] transition-all hover:bg-[#292926] active:scale-[0.98]"
            >
              <span>Aplicar agora</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#F4D647] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Dobra 1: Hero + Multi-Step Application Form (55% Left / 45% Right on Desktop) */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 pt-7 pb-14 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-11 lg:pb-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[55fr_45fr] lg:items-center lg:gap-11 xl:gap-14">
          {/* Coluna Esquerda (55%) */}
          <div className="flex flex-col">
            {/* Pré-headline (badge) */}
            <div className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#161616]/10 bg-white/95 py-1 pr-4 pl-1.5 shadow-[0_4px_16px_-4px_rgba(22,22,22,0.08)] backdrop-blur-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#161616] text-[#F4D647]">
                <Sparkles className="h-3 w-3" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-[0.075em] text-[#161616] uppercase">
                IMPLEMENTAÇÃO PERSONALIZADA DE IA PARA EMPRESAS
              </span>
            </div>

            {/* Headline (H1) */}
            <h1 className="font-display text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.036em] text-[#161616] sm:text-[2.35rem] lg:text-[2.52rem] xl:text-[2.78rem]">
              Pare de trabalhar só para pagar folha salarial. Implementamos uma equipe de agentes
              de IA sob medida para o seu negócio pelo custo de menos de um estagiário.
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-[585px] text-[15.5px] leading-[1.65] text-[#57564F] sm:text-[17px]">
              Chega de ver seu lucro ir embora em salários, encargos e agências que atrasam.
              Mapeamos sua operação e criamos agentes de IA personalizados para executar seu
              marketing, vendas e processos em minutos — 24h por dia.
            </p>

            {/* 3 Bullets curtos de apoio */}
            <ul className="mt-6 space-y-2.5">
              {HERO_BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[14.5px] font-medium text-[#161616] sm:text-[15.5px]"
                >
                  <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[#F4D647] shadow-[0_2px_6px_rgba(22,22,22,0.16)]">
                    <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Editorial Dark Live Command Strip */}
            <div className="mt-7 hidden lg:block">
              <div className="overflow-hidden rounded-2xl border border-[#292926] bg-[#161616] p-3.5 text-white shadow-[0_20px_44px_-18px_rgba(22,22,22,0.42)]">
                <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.09em] text-white/70 uppercase">
                      EQUIPE EM OPERAÇÃO CONTÍNUA
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F4D647] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#161616]">
                    <Zap className="h-2.5 w-2.5 fill-current" />
                    SOB MEDIDA · 24/7
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {LIVE_AGENTS.map((agent) => {
                    const Icon = agent.icon;
                    return (
                      <div
                        key={agent.role}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 py-2"
                      >
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            agent.active
                              ? 'bg-[#F4D647] text-[#161616]'
                              : 'bg-white/[0.09] text-[#F4D647]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0 flex-1 leading-tight">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[11.5px] font-semibold text-white">
                              {agent.role}
                            </span>
                            <span className="shrink-0 font-mono text-[9.5px] text-emerald-400">
                              {agent.time}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[10.5px] text-white/55">
                            {agent.detail}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita (45%) — 3-Step Application Form */}
          <MultiStepForm
            formRef={formRef}
            nameInputRef={nameInputRef}
            pulseForm={pulseForm}
          />
        </div>
      </div>
    </header>
  );
}
