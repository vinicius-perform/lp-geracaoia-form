import React, { useEffect, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ContrastSection } from './components/ContrastSection';
import { SpecialistsSection } from './components/SpecialistsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FaqSection } from './components/FaqSection';
import { captureTrackingParams } from './services/leadService';

export default function App() {
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const [pulseForm, setPulseForm] = useState(false);

  useEffect(() => {
    captureTrackingParams();
  }, []);

  const handleScrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setPulseForm(false);
    requestAnimationFrame(() => {
      setPulseForm(true);
    });

    setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus({ preventScroll: true });
      }
    }, 520);

    setTimeout(() => {
      setPulseForm(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F1F1EE] text-[#161616]">
      <HeroSection
        formRef={formRef}
        nameInputRef={nameInputRef}
        pulseForm={pulseForm}
      />
      <main>
        <ContrastSection onScrollToForm={handleScrollToForm} />
        <SpecialistsSection />
        <HowItWorksSection />
        <FaqSection onScrollToForm={handleScrollToForm} />
      </main>
    </div>
  );
}
