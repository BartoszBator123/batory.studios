import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  visible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  visible = true,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: t.about, isUnlinked: false },
    { href: '#', label: t.gallery, isUnlinked: true },
    { href: '#kontakt', label: t.contact, isUnlinked: false },
  ];

  useEffect(() => {
    if (!visible) {
      setMobileMenuOpen(false);
    }
  }, [visible]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: visible ? 0 : -24, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden={!visible}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      } ${
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-md border-b border-[#1f1f1f] py-3.5 shadow-lg shadow-black/40'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Maksymalnie do lewego marginesu: batory.studios web development */}
          <a
            href="#"
            className="flex items-baseline gap-1.5 sm:gap-2 text-white font-semibold tracking-tight text-lg sm:text-xl group whitespace-nowrap shrink-0"
          >
            <span>{t.brand}</span>
            <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-[#71717a] uppercase font-normal">
              {t.badge}
            </span>
          </a>

          {/* Maksymalnie do prawego marginesu: zakładki z odnośnikami do przycisku zmiany języka */}
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 shrink-0">
            {/* Zakładki z odnośnikami przesunięte do prawej strony obok przycisku zmiany języka */}
            <nav className="hidden lg:flex items-center gap-6 md:gap-7 text-xs font-mono font-medium text-[#a1a1aa]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.isUnlinked) {
                      e.preventDefault();
                    }
                  }}
                  className="font-mono text-xs text-[#a1a1aa] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 tracking-normal cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Przycisk z zmianą języka maksymalnie do prawego marginesu */}
            <div className="flex items-center border border-[#262626] rounded-md p-0.5 bg-[#0a0a0a]">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onLanguageChange('pl')}
                className={`px-2 py-1 text-xs font-mono rounded transition-colors ${
                  language === 'pl'
                    ? 'bg-[#262626] text-white font-semibold'
                    : 'text-[#71717a] hover:text-white'
                }`}
                aria-label="Przełącz na język polski"
              >
                PL
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-1 text-xs font-mono rounded transition-colors ${
                  language === 'en'
                    ? 'bg-[#262626] text-white font-semibold'
                    : 'text-[#71717a] hover:text-white'
                }`}
                aria-label="Switch to English"
              >
                EN
              </motion.button>
            </div>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#a1a1aa] hover:text-white rounded-md border border-[#262626] bg-[#0a0a0a] transition-colors"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation Drawer with AnimatePresence */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="lg:hidden mt-3 p-3 sm:p-4 border border-[#262626] bg-[#09090b]/95 backdrop-blur-xl rounded-xl space-y-1.5 shadow-2xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.isUnlinked) {
                      e.preventDefault();
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg font-mono text-sm text-[#ededed] hover:text-white hover:bg-[#18181b] transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#52525b] font-mono">→</span>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
