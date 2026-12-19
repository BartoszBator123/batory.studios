import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { HeroShowreel } from './components/HeroShowreel';
import { AboutSection } from './components/AboutSection';
import { IdeasCarousel } from './components/IdeasCarousel';
import { InquiryForm } from './components/InquiryForm';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { CookieBanner } from './components/CookieBanner';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bator_lang');
      return saved === 'en' ? 'en' : 'pl';
    } catch {
      return 'pl';
    }
  });

  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('bator_lang', language);
    } catch (e) {
      console.warn('LocalStorage unavailable', e);
    }
  }, [language]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed] font-sans antialiased selection:bg-white selection:text-black relative overflow-x-hidden w-full">
      {/* Top Bar Navigation: Brand & Nav links shifted to the left, no contact button */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="w-full overflow-x-hidden">
        {/* HERO SECTION: Showreel Scene 01 (Google Search) */}
        <section className="relative w-full h-[100dvh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <HeroShowreel language={language} />
        </section>

        {/* 1. Sekcja: O mnie (Czysta prezentacja o mnie bez filozofii inżynierii) */}
        <AboutSection language={language} />

        {/* Kafelki z propozycjami pomiędzy sekcją o mnie a kontakt */}
        <IdeasCarousel language={language} />

        {/* 2. Sekcja: Formularz kontaktowy / Kontakt */}
        <InquiryForm language={language} />
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
      />

      {/* GDPR Privacy Policy Modal */}
      <PrivacyModal
        isOpen={privacyModalOpen}
        language={language}
        onClose={() => setPrivacyModalOpen(false)}
      />

      {/* GDPR Cookie Consent Banner & Preferences Modal */}
      <CookieBanner
        language={language}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        openManageModal={cookieModalOpen}
        onCloseManageModal={() => setCookieModalOpen(false)}
      />
    </div>
  );
}
