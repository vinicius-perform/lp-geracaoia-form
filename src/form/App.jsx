import React, { useEffect } from 'react';
import { MultiStepForm } from './components/MultiStepForm';
import { captureTrackingParams } from '../services/leadService';

export default function App() {
  useEffect(() => {
    captureTrackingParams();
  }, []);

  return (
    <main className="min-h-dvh w-full bg-white text-[#161616]">
      <MultiStepForm />
    </main>
  );
}
