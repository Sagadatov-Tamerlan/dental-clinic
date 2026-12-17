import React, { useEffect, useMemo } from 'react';
import { getClinicConfig, getCityLocative } from './config';
import { ReadingProgressBar } from './components/MotionPrimitives';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import ServicesBento from './components/ServicesBento';
import TreatmentQuiz from './components/TreatmentQuiz';
import TeamFaqContacts from './components/TeamFaqContacts';

export default function App() {
  const config = useMemo(() => getClinicConfig(), []);

  useEffect(() => {
    document.title = `${config.name} — Стоматологическая клиника в ${getCityLocative(
      config.city
    )}`;
  }, [config.name, config.city]);

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-white text-[#0F172A] flex flex-col pb-24 md:pb-0">
      <ReadingProgressBar />
      <Header config={config} />
      <main className="flex-1 w-full overflow-x-hidden">
        <HeroSection config={config} />
        <TrustStrip config={config} />
        <ServicesBento config={config} />
        <TreatmentQuiz config={config} />
        <TeamFaqContacts config={config} />
      </main>
    </div>
  );
}
