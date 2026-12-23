import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Loader2, Lock } from 'lucide-react';
import { sendLeadToGeracaoIA } from '../services/leadService';
import { trackMetaLead } from '../services/metaPixel';

const INSTAGRAM_URL = 'https://www.instagram.com/geracaoia.ai/';
const REDIRECT_SECONDS = 5;

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const DDI_OPTIONS = [
  { code: 'BR', dial: '+55' },
  { code: 'PT', dial: '+351' },
  { code: 'US', dial: '+1' },
  { code: 'AR', dial: '+54' },
];

const SEGMENT_OPTIONS = [
  'Serviços / Consultoria',
  'Clínica / Saúde',
  'E-commerce / Varejo',
  'Agência / Marketing',
  'Infoprodutos / Educação',
  'Imobiliária / Construção',
  'Tecnologia / SaaS',
  'Indústria / B2B',
  'Outro segmento',
];

const ROLE_OPTIONS = [
  'Sócio / Fundador / CEO',
  'Diretor(a)',
  'Gerente de Marketing / Comercial',
  'Coordenador(a) / Head',
  'Outro cargo',
];

const ANNUAL_REVENUE_OPTIONS = [
  'Até R$ 250 mil/ano',
  'R$ 250 mil a R$ 600 mil/ano',
  'R$ 600 mil a R$ 1,8 milhão/ano',
  'R$ 1,8 milhão a R$ 5 milhões/ano',
  'Acima de R$ 5 milhões/ano',
];

function formatPhone(value, dial) {
  const digits = value.replace(/\D/g, '').slice(0, dial === '+55' ? 11 : 15);
  if (dial !== '+55') return digits;
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function StepSelect({ id, label, placeholder, value, options, error, onChange, openUpward = false }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#57564F] uppercase"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-2.5 text-left text-[13.5px] transition-all focus:outline-none focus:ring-2 ${
          value ? 'font-medium text-[#161616]' : 'text-[#8B8A82]'
        } ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
            : open
            ? 'border-[#B89B1E] ring-2 ring-[#F4D647]/40'
            : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
        }`}
      >
        <span className="min-w-0 flex-1 truncate">{value || placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6E6D65] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#161616]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className={`absolute right-0 left-0 z-40 max-h-52 overflow-y-auto rounded-xl border border-[#161616]/12 bg-white p-1 shadow-[0_18px_40px_-10px_rgba(22,22,22,0.22)] ${
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          {options.map((opt) => {
            const selected = value === opt;
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                    selected
                      ? 'bg-[#FBF3C8] font-semibold text-[#161616]'
                      : 'text-[#3A3934] hover:bg-[#F5F4F0]'
                  }`}
                >
                  <span>{opt}</span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#161616]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {error && <p className="mt-1 text-[11.5px] font-medium text-red-600">{error}</p>}
    </div>
  );
}

function DdiSelect({ selected, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-label="Selecionar DDI"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-full cursor-pointer items-center gap-1.5 rounded-xl border bg-white px-3 py-2.5 text-[13px] font-semibold text-[#161616] transition-all focus:outline-none focus:ring-2 ${
          open
            ? 'border-[#B89B1E] ring-2 ring-[#F4D647]/40'
            : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
        }`}
      >
        <span className="font-mono text-[10.5px] font-bold text-[#6E6D65]">{selected.code}</span>
        <span>{selected.dial}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#6E6D65] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#161616]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-full left-0 z-40 mt-1.5 w-32 overflow-hidden rounded-xl border border-[#161616]/12 bg-white p-1 shadow-[0_14px_30px_-8px_rgba(22,22,22,0.2)]"
        >
          {DDI_OPTIONS.map((item) => {
            const isSelected = item.code === selected.code;
            return (
              <li key={item.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(item);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] transition-colors ${
                    isSelected
                      ? 'bg-[#FBF3C8] font-semibold text-[#161616]'
                      : 'text-[#3A3934] hover:bg-[#F5F4F0]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="font-mono text-[10.5px] text-[#6E6D65]">{item.code}</span>
                    <span>{item.dial}</span>
                  </span>
                  {isSelected && <Check className="h-3 w-3 text-[#161616]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function StepperBar({ currentStep }) {
  return (
    <div
      className="flex items-center justify-center rounded-t-[20px] bg-[#161616] px-6 py-4"
      aria-label={`Etapa ${currentStep} de 3`}
    >
      <div className="flex items-center">
        {[1, 2, 3].map((stepNumber, index) => {
          const isCompleted = currentStep > stepNumber;
          const isActive = currentStep === stepNumber;
          const lineFilled = currentStep > stepNumber;

          return (
            <React.Fragment key={stepNumber}>
              <span
                className={`relative flex h-2.5 w-2.5 items-center justify-center rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#F4D647] ring-[5px] ring-[#F4D647]/28'
                    : isCompleted
                    ? 'bg-[#F4D647]'
                    : 'bg-[#4B4B46]'
                }`}
              />
              {index < 2 && (
                <span
                  className={`h-[1.5px] w-11 transition-colors duration-300 sm:w-14 ${
                    lineFilled ? 'bg-[#F4D647]' : 'bg-[#3C3C37]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function MultiStepForm({ formRef, nameInputRef, pulseForm }) {
  const [step, setStep] = useState(1);
  const [ddi, setDdi] = useState(DDI_OPTIONS[0]);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    empresa: '',
    segmento: '',
    cargo: '',
    faturamentoAnual: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [redirectSeconds, setRedirectSeconds] = useState(REDIRECT_SECONDS);

  const companyInputRef = useRef(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (step !== 3) return undefined;
    setRedirectSeconds(REDIRECT_SECONDS);

    const intervalId = window.setInterval(() => {
      setRedirectSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      window.location.href = INSTAGRAM_URL;
    }, REDIRECT_SECONDS * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [step]);

  const handleChange = (field, value) => {
    const nextValue = field === 'whatsapp' ? formatPhone(value, ddi.dial) : value;
    setFormData((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleDdiChange = (newDdi) => {
    setDdi(newDdi);
    setFormData((prev) => ({
      ...prev,
      whatsapp: formatPhone(prev.whatsapp, newDdi.dial),
    }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.nome.trim() || formData.nome.trim().length < 2) {
      newErrors.nome = 'Informe seu nome completo.';
    }
    const phoneDigits = formData.whatsapp.replace(/\D/g, '');
    const minDigits = ddi.dial === '+55' ? 10 : 7;
    if (phoneDigits.length < minDigits) {
      newErrors.whatsapp = 'Informe um WhatsApp válido.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Informe um e-mail válido.';
    }
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.empresa.trim()) {
      newErrors.empresa = 'Informe o nome da empresa.';
    }
    if (!formData.segmento) {
      newErrors.segmento = 'Escolha o segmento.';
    }
    if (!formData.cargo) {
      newErrors.cargo = 'Escolha o seu cargo.';
    }
    if (!formData.faturamentoAnual) {
      newErrors.faturamentoAnual = 'Escolha a faixa de faturamento.';
    }
    return newErrors;
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    const validationErrors = validateStep1();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStep(2);
    setTimeout(() => {
      if (companyInputRef.current) {
        companyInputRef.current.focus({ preventScroll: true });
      }
    }, 120);
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    const validationErrors = validateStep2();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    submittingRef.current = true;
    setSubmitting(true);
    let leadResult = null;
    try {
      leadResult = await sendLeadToGeracaoIA({
        nome: formData.nome,
        ddi: ddi.dial,
        whatsapp: formData.whatsapp,
        email: formData.email,
        empresa: formData.empresa,
        segmento: formData.segmento,
        cargo: formData.cargo,
        faturamentoAnual: formData.faturamentoAnual,
      });
    } catch (err) {
      console.error('Erro ao enviar lead para Geracao IA:', err);
    } finally {
      // Dispara o evento Lead na Meta somente ao finalizar todo o cadastro (Etapa 3)
      trackMetaLead({
        externalId: leadResult?.payload?.external_id || '',
        email: formData.email,
        ddi: ddi.dial,
        whatsapp: formData.whatsapp,
        segmento: formData.segmento,
      });
      submittingRef.current = false;
      setSubmitting(false);
      setStep(3);
    }
  };

  const firstName = formData.nome.trim().split(/\s+/)[0] || 'Empreendedor';

  return (
    <div id="aplicacao" ref={formRef} className="scroll-mt-20">
      <div
        className={`relative rounded-[28px] bg-gradient-to-br from-[#F8DC60] via-[#F4D647] to-[#E9C52F] p-2 sm:p-2.5 transition-all duration-300 ${
          pulseForm ? 'animate-form-pulse' : 'shadow-hero-stage'
        }`}
      >
        {/* Subtle precision grid etched into the golden stage frame */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[28px] bg-gold-grid opacity-55"
          aria-hidden="true"
        />

        {/* Card Container with Dark Stepper Header + Crisp White Body */}
        <div className="relative z-10 rounded-[21px] border border-[#161616]/[0.08] bg-white shadow-[0_12px_32px_-12px_rgba(22,22,22,0.18)]">
          <StepperBar currentStep={step} />

          <div className="p-5 sm:p-6 lg:p-7">
            {/* ETAPA 1 — Contato */}
            {step === 1 && (
              <form
                key="step-1"
                onSubmit={handleNextStep}
                noValidate
                className="animate-step-in space-y-4"
              >
                <div>
                  <h2 className="font-display text-[1.3rem] font-extrabold tracking-[-0.025em] text-[#161616] sm:text-[1.4rem]">
                    Aplique para o diagnóstico gratuito
                  </h2>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#57564F]">
                    Preencha em 60s para entendermos sua operação e desenharmos sua estrutura de
                    IA.
                  </p>
                </div>

                {/* Nome completo */}
                <div>
                  <label
                    htmlFor="nome"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#57564F] uppercase"
                  >
                    NOME COMPLETO
                  </label>
                  <input
                    ref={nameInputRef}
                    id="nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    placeholder="Como você se chama"
                    value={formData.nome}
                    onChange={(e) => handleChange('nome', e.target.value)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-[#161616] placeholder:text-[#9A9990] transition-all focus:outline-none focus:ring-2 ${
                      errors.nome
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
                    }`}
                  />
                  {errors.nome && (
                    <p className="mt-1 text-[11.5px] font-medium text-red-600">{errors.nome}</p>
                  )}
                </div>

                {/* WhatsApp com seletor de DDI */}
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#57564F] uppercase"
                  >
                    WHATSAPP
                  </label>
                  <div className="flex items-stretch gap-2">
                    <DdiSelect selected={ddi} onSelect={handleDdiChange} />
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      autoComplete="tel"
                      placeholder={ddi.dial === '+55' ? '(00) 00000-0000' : 'Número com DDD'}
                      value={formData.whatsapp}
                      onChange={(e) => handleChange('whatsapp', e.target.value)}
                      className={`min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-[#161616] placeholder:text-[#9A9990] transition-all focus:outline-none focus:ring-2 ${
                        errors.whatsapp
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
                      }`}
                    />
                  </div>
                  {errors.whatsapp && (
                    <p className="mt-1 text-[11.5px] font-medium text-red-600">{errors.whatsapp}</p>
                  )}
                </div>

                {/* E-mail */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#57564F] uppercase"
                  >
                    E-MAIL
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nome@empresa.com.br"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-[#161616] placeholder:text-[#9A9990] transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11.5px] font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Botão Continuar */}
                <button
                  type="submit"
                  className="group mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#161616] px-5 py-3.5 text-[14.5px] font-bold tracking-tight text-white shadow-[0_12px_28px_-8px_rgba(22,22,22,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#232320] active:translate-y-0"
                >
                  <span>Continuar</span>
                  <ArrowRight className="h-4 w-4 text-[#F4D647] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <div className="flex items-center justify-center gap-1.5 pt-0.5 text-center text-[11.5px] text-[#6E6D65]">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#57564F]" />
                  <span>Seus dados estão protegidos.</span>
                </div>
              </form>
            )}

            {/* ETAPA 2 — Empresa */}
            {step === 2 && (
              <form
                key="step-2"
                onSubmit={handleComplete}
                noValidate
                className="animate-step-in space-y-3.5"
              >
                <div>
                  <h2 className="font-display text-[1.35rem] font-extrabold tracking-[-0.025em] text-[#161616] sm:text-[1.45rem]">
                    Boa, {firstName}!
                  </h2>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#57564F]">
                    Agora, conte um pouco da sua empresa.
                  </p>
                </div>

                {/* Nome da empresa */}
                <div>
                  <label
                    htmlFor="empresa"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#57564F] uppercase"
                  >
                    NOME DA EMPRESA
                  </label>
                  <input
                    ref={companyInputRef}
                    id="empresa"
                    name="empresa"
                    type="text"
                    placeholder="Como a empresa se chama"
                    value={formData.empresa}
                    onChange={(e) => handleChange('empresa', e.target.value)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-[#161616] placeholder:text-[#9A9990] transition-all focus:outline-none focus:ring-2 ${
                      errors.empresa
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-[#DCDAD0] hover:border-[#BDBBB0] focus:border-[#B89B1E] focus:ring-[#F4D647]/40'
                    }`}
                  />
                  {errors.empresa && (
                    <p className="mt-1 text-[11.5px] font-medium text-red-600">{errors.empresa}</p>
                  )}
                </div>

                {/* Segmento */}
                <StepSelect
                  id="segmento"
                  label="SEGMENTO"
                  placeholder="Escolha o segmento"
                  value={formData.segmento}
                  options={SEGMENT_OPTIONS}
                  error={errors.segmento}
                  onChange={(val) => handleChange('segmento', val)}
                />

                {/* Seu cargo */}
                <StepSelect
                  id="cargo"
                  label="SEU CARGO"
                  placeholder="Escolha o seu cargo"
                  value={formData.cargo}
                  options={ROLE_OPTIONS}
                  error={errors.cargo}
                  onChange={(val) => handleChange('cargo', val)}
                />

                {/* Faturamento anual */}
                <StepSelect
                  id="faturamentoAnual"
                  label="FATURAMENTO ANUAL"
                  placeholder="Escolha a faixa"
                  value={formData.faturamentoAnual}
                  options={ANNUAL_REVENUE_OPTIONS}
                  error={errors.faturamentoAnual}
                  onChange={(val) => handleChange('faturamentoAnual', val)}
                  openUpward
                />

                {/* Botão Concluir */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#161616] px-5 py-3.5 text-[14.5px] font-bold tracking-tight text-white shadow-[0_12px_28px_-8px_rgba(22,22,22,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#232320] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#F4D647]" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <span>Concluir</span>
                      <ArrowRight className="h-4 w-4 text-[#F4D647] transition-transform duration-200 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {/* Voltar para o contato */}
                <div className="pt-0.5 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep(1);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#57564F] transition-colors hover:text-[#161616]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Voltar para o contato</span>
                  </button>
                </div>
              </form>
            )}

            {/* ETAPA 3 — Aviso de contato nos próximos segundos + Convite para o Instagram */}
            {step === 3 && (
              <div key="step-3" className="animate-step-in py-8 text-center sm:py-10">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                  <Check className="h-7 w-7 stroke-[2.6]" />
                </div>

                <h2 className="font-display text-[1.5rem] font-extrabold tracking-[-0.03em] text-[#161616] sm:text-[1.65rem]">
                  Recebemos, {firstName}!
                </h2>

                <p className="mx-auto mt-3 max-w-[340px] text-[15px] leading-[1.6] text-[#57564F]">
                  Nosso time irá entrar em contato com você pelo WhatsApp nos próximos segundos.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1.5 text-[12px] font-semibold text-emerald-800">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span>Time acionado · Retorno em instantes</span>
                </div>

                <div className="mx-auto mt-7 max-w-[340px] border-t border-[#ECEBE4] pt-6">
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#57564F]">
                    <InstagramIcon className="h-4 w-4 shrink-0 text-[#161616]" />
                    <span>
                      {redirectSeconds > 0 ? (
                        <>
                          Redirecionando para o Instagram em{' '}
                          <strong className="font-mono font-bold tabular-nums text-[#161616]">
                            {redirectSeconds}s
                          </strong>
                        </>
                      ) : (
                        <strong className="font-semibold text-[#161616]">
                          Redirecionando para o Instagram...
                        </strong>
                      )}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEBE4]">
                    <div
                      className="animate-redirect-bar h-full origin-left rounded-full bg-[#161616]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 text-[12px] text-[#6E6D65]">
                    Não redirecionou?{' '}
                    <a
                      href={INSTAGRAM_URL}
                      className="font-semibold text-[#161616] underline decoration-[#F4D647] decoration-2 underline-offset-2 transition-colors hover:text-[#57564F]"
                    >
                      Abrir @geracaoia.ai agora
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
