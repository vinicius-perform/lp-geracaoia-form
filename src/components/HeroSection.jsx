import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { MultiStepForm } from './MultiStepForm';

const HERO_BULLETS = [
  'Zero encargos trabalhistas, férias ou turnover',
  'Implementação sob medida para o seu modelo de negócio',
  'Operação 24h por dia em um único lugar',
];

export function HeroSection({ formRef, nameInputRef, pulseForm }) {
  return (
    <header id="topo" className="relative overflow-x-clip">
      {/* Architectural Background Grid + Sculptural Illuminated Tiles + Warm Brand Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-arch-grid mask-radial-fade opacity-90" />

        {/* Subtle illuminated architectural tiles echoing modern SaaS grid craft */}
        <div className="absolute top-[72px] left-[8%] hidden h-14 w-14 rounded-sm bg-white/55 lg:block" />
        <div className="absolute top-[184px] left-[4%] hidden h-14 w-14 rounded-sm bg-[#FBF3C8]/65 lg:block" />
        <div className="absolute top-[128px] left-[44%] hidden h-14 w-14 rounded-sm bg-white/60 lg:block" />
        <div className="absolute top-[408px] left-[36%] hidden h-14 w-14 rounded-sm bg-[#FBF3C8]/55 lg:block" />
        <div className="absolute top-[72px] right-[7%] hidden h-14 w-14 rounded-sm bg-[#F4D647]/20 lg:block" />

        {/* Layered warm ambient aura (pure radial gradients — zero expensive GPU blur passes) */}
        <div
          className="absolute -top-44 right-[-12%] h-[760px] w-[760px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244,214,71,0.32) 0%, rgba(244,214,71,0.12) 42%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-20 left-[-14%] h-[580px] w-[580px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.35) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute right-[18%] -bottom-16 h-[420px] w-[580px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse, rgba(251,243,200,0.78) 0%, rgba(251,243,200,0.28) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Dobra 1: Top Centered Hook + 2-Column Split (55% Left / 45% Right) */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-24">
        {/* Parte 1: Badge + Hook Principal Centralizados no Topo */}
        <div className="mx-auto max-w-[1140px] text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#161616]/10 bg-white/95 py-1 pr-4 pl-1.5 shadow-[0_4px_16px_-4px_rgba(22,22,22,0.08)] backdrop-blur-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#161616] text-[#F4D647]">
              <Sparkles className="h-3 w-3" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.075em] text-[#161616] uppercase sm:text-[11px]">
              IMPLEMENTAÇÃO PERSONALIZADA DE IA PARA EMPRESAS
            </span>
          </div>

          <h1 className="font-display text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#161616] sm:text-[2.5rem] lg:text-[2.8rem] xl:text-[3.05rem]">
            Pare de trabalhar só para pagar folha salarial.
          </h1>
        </div>

        {/* Parte 2: Segunda parte da promessa + Formulário de 3 Etapas */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:mt-12 lg:mt-16 lg:grid-cols-[55fr_45fr] lg:items-center lg:gap-11 xl:gap-14">
          {/* Coluna Esquerda (55%) */}
          <div className="flex flex-col">
            <p className="font-display text-[1.45rem] font-extrabold leading-[1.16] tracking-[-0.03em] text-[#161616] sm:text-[1.85rem] lg:text-[2.1rem] xl:text-[2.3rem]">
              Implementamos uma equipe de agentes de IA sob medida para o seu negócio pelo custo
              de menos de um estagiário.
            </p>

            {/* 3 Bullets curtos de apoio */}
            <ul className="mt-6 space-y-3.5 sm:mt-7">
              {HERO_BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] font-medium text-[#161616] sm:text-[16px]"
                >
                  <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[#F4D647] shadow-[0_2px_6px_rgba(22,22,22,0.16)]">
                    <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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
