import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface ServicesSectionProps {
  language: Language;
  onOpenInquiry: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  language,
  onOpenInquiry,
}) => {
  const t = TRANSLATIONS[language].services;

  return (
    <section id="services" className="py-24 border-t border-[#1a1a1a] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#71717a] block mb-2">
            {t.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 text-balance">
            {t.title}
          </h2>
          <p className="text-sm md:text-base text-[#a1a1aa] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.items.map((item) => (
            <div
              key={item.index}
              className="p-8 rounded-xl border border-[#262626] bg-[#09090b] hover:border-[#404040] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="text-xs font-mono text-[#71717a] uppercase tracking-wider block mb-4">
                  {item.index} // Scope
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#71717a]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[#a1a1aa] bg-[#111114] px-2.5 py-1 rounded border border-[#1f1f1f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={onOpenInquiry}
                  className="text-xs font-medium text-white hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Wycena</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
