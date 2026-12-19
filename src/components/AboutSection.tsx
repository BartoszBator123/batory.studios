import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface AboutSectionProps {
  language: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].about;

  return (
    <section id="about" className="pt-16 sm:pt-24 pb-8 sm:pb-12 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Górny znacznik: <o mnie> z animacją pojawiania się */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-mono text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 sm:mb-10 select-none"
        >
          {language === 'pl' ? '<o mnie>' : '<about>'}
        </motion.div>

        {/* Wcięcie od tabulatora dla zawartości sekcji o mnie z linią wskaźnika kodu */}
        <div className="border-l border-[#262626]/70 pl-3.5 sm:pl-8 md:pl-12 lg:pl-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-3 sm:space-y-4 my-1 sm:my-2"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed pt-1 sm:pt-2">
              {t.bio}
            </p>
          </motion.div>
        </div>

        {/* Dolny znacznik: </o mnie> z animacją */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-mono text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-8 sm:mt-12 select-none"
        >
          {language === 'pl' ? '</o mnie>' : '</about>'}
        </motion.div>
      </div>
    </section>
  );
};


