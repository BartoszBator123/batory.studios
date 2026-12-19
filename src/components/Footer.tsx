import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  language: Language;
  onOpenPrivacy: () => void;
  onOpenCookieSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenPrivacy,
  onOpenCookieSettings,
}) => {
  const t = TRANSLATIONS[language].footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 sm:py-12 bg-[#050505] text-[#71717a] text-xs border-t border-[#141416]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left">
          {/* Brand & Copyright */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
            <span className="font-bold text-white font-mono tracking-tight text-sm">
              {t.brand}
            </span>
            <span aria-hidden="true" className="text-[#3f3f46]">·</span>
            <span>© {new Date().getFullYear()} {t.brand}. {t.rights}</span>
          </div>

          {/* Legal Links & Privacy */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              {t.privacyPolicy}
            </button>

            <button
              onClick={onOpenCookieSettings}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              {t.cookieSettings}
            </button>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white hover:text-[#d4d4d8] font-mono transition-colors group cursor-pointer"
              aria-label={t.backToTop}
            >
              <span>{t.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
