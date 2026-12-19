import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface InquiryFormProps {
  language: Language;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ language }) => {
  const t = TRANSLATIONS[language].inquiry;

  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ email?: string; description?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  React.useEffect(() => {
    const handleSelectIdea = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setDescription((prev) => {
          if (!prev.trim()) {
            return customEvent.detail;
          }
          return `${customEvent.detail}\n\n${prev}`;
        });
        setErrors((prev) => ({ ...prev, description: undefined }));
      }
    };

    window.addEventListener('select-website-idea', handleSelectIdea);
    return () => {
      window.removeEventListener('select-website-idea', handleSelectIdea);
    };
  }, []);

  const validate = (): boolean => {
    const newErrors: { email?: string; description?: string } = {};

    if (!email.trim()) {
      newErrors.email = language === 'pl' ? 'Podaj adres e-mail' : 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = language === 'pl' ? 'Podaj poprawny adres e-mail' : 'Please enter a valid email address';
    }

    if (!description.trim() || description.trim().length < 5) {
      newErrors.description = language === 'pl' ? 'Opisz krótko swój pomysł' : 'Please describe your idea';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setEmail('');
    setDescription('');
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="kontakt" className="pt-8 sm:pt-12 pb-16 sm:pb-24 scroll-mt-12">
      <span id="formularz" className="scroll-mt-12" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Górna linia: <kontakt> z płynną animacją */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-mono text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 sm:mb-10 select-none"
        >
          {language === 'pl' ? '<kontakt>' : '<contact>'}
        </motion.div>

        {/* Wcięcie od tabulatora dla zawartości sekcji kontakt z linią wskaźnika kodu */}
        <div className="border-l border-[#262626]/70 pl-3.5 sm:pl-8 md:pl-12 lg:pl-16">
          {/* Układ 2-kolumnowy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-start my-1 sm:my-2">
            {/* Lewa kolumna: Tekst sekcji */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-3 sm:space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
                {t.title}
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed pt-1 sm:pt-2">
                {t.subtitle}
              </p>
            </motion.div>

            {/* Prawa kolumna: Formularz kontaktowy z animacją */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="bg-[#09090b] border border-[#262626] rounded-xl p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    /* Ekran potwierdzenia wysyłki */
                    <motion.div
                      key="submitted-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="py-8 text-center space-y-4 sm:space-y-5"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -25 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 260, delay: 0.1 }}
                        className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center mx-auto"
                      >
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="space-y-1.5 px-2"
                      >
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          {t.successTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#a1a1aa] max-w-sm mx-auto leading-relaxed">
                          {t.successDesc}{' '}
                          <span className="text-white font-mono break-all">{email}</span>{' '}
                          {t.successEta}
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        className="pt-2"
                      >
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={handleReset}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono text-black bg-white rounded-md hover:bg-[#e4e4e7] transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{t.sendAnother}</span>
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 sm:space-y-6"
                    >
                      {/* 1. Pole: Email */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono text-[#a1a1aa]"
                        >
                          {language === 'pl' ? 'Adres e-mail' : 'Email address'}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder={language === 'pl' ? 'twoj.email@domena.com' : 'you@domain.com'}
                          className={`w-full px-3.5 sm:px-4 py-2.5 rounded-lg bg-[#0c0c0e] border text-base sm:text-sm text-white placeholder-[#52525b] focus:outline-none focus:ring-1 focus:ring-white transition-all duration-200 ${
                            errors.email ? 'border-red-500' : 'border-[#262626] hover:border-[#38383e]'
                          }`}
                        />
                        {errors.email && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-red-400 mt-1 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </motion.p>
                        )}
                      </div>

                      {/* 2. Pole tekstowe: Opis pomysłu */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-description"
                          className="block text-xs font-mono text-[#a1a1aa]"
                        >
                          {language === 'pl' ? 'Opis Twojego pomysłu' : 'Describe your ideas'}
                        </label>
                        <textarea
                          id="contact-description"
                          rows={4}
                          value={description}
                          onChange={(e) => {
                            setDescription(e.target.value);
                            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                          }}
                          placeholder={
                            language === 'pl'
                              ? 'Opisz swój pomysł, wymagania lub stronę, którą chcesz zrealizować...'
                              : 'Describe your ideas, requirements, or website you would like to build...'
                          }
                          className={`w-full p-3.5 sm:p-4 rounded-lg bg-[#0c0c0e] border text-base sm:text-sm text-white placeholder-[#52525b] focus:outline-none focus:ring-1 focus:ring-white transition-all duration-200 ${
                            errors.description ? 'border-red-500' : 'border-[#262626] hover:border-[#38383e]'
                          }`}
                        />
                        {errors.description && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-red-400 mt-1 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.description}</span>
                          </motion.p>
                        )}
                      </div>

                      {/* Przycisk wysyłki */}
                      <div className="pt-1 sm:pt-2">
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 text-sm font-semibold text-black bg-white rounded-lg hover:bg-[#e4e4e7] disabled:opacity-50 transition-colors shadow-lg"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                              <span>{t.submittingBtn}</span>
                            </>
                          ) : (
                            <>
                              <span>{t.submitBtn}</span>
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dolna linia: </kontakt> z animacją */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-mono text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-8 sm:mt-12 select-none"
        >
          {language === 'pl' ? '</kontakt>' : '</contact>'}
        </motion.div>
      </div>
    </section>
  );
};

