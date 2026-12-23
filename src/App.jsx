import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { captureTrackingParams } from './services/leadService';

const loadContrast = () =>
  import('./components/ContrastSection').then((m) => ({ default: m.ContrastSection }));
const loadSpecialists = () =>
  import('./components/SpecialistsSection').then((m) => ({ default: m.SpecialistsSection }));
const loadHowItWorks = () =>
  import('./components/HowItWorksSection').then((m) => ({ default: m.HowItWorksSection }));
const loadFaq = () =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }));

const ContrastSection = lazy(loadContrast);
const SpecialistsSection = lazy(loadSpecialists);
const HowItWorksSection = lazy(loadHowItWorks);
const FaqSection = lazy(loadFaq);

export default function App() {
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const [pulseForm, setPulseForm] = useState(false);

  useEffect(() => {
    captureTrackingParams();

    // Preload below-the-fold chunks while browser is idle so scrolling stays instantaneous
    const preload = () => {
      loadContrast();
      loadSpecialists();
      loadHowItWorks();
      loadFaq();
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preload, 300);
    return () => window.clearTimeout(timer);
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
        <Suspense fallback={null}>
          <ContrastSection onScrollToForm={handleScrollToForm} />
          <SpecialistsSection />
          <HowItWorksSection />
          <FaqSection onScrollToForm={handleScrollToForm} />
        </Suspense>
      </main>
    </div>
  );
}
