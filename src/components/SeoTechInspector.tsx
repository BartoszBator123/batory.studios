import React, { useState } from 'react';
import { Copy, Check, Search, ShieldCheck, Gauge, Code2, Globe } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface SeoTechInspectorProps {
  language: Language;
}

export const SeoTechInspector: React.FC<SeoTechInspectorProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'vitals' | 'schema' | 'serp' | 'integration'>('vitals');
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedGSC, setCopiedGSC] = useState(false);
  const t = TRANSLATIONS[language].seoInspector;

  const jsonLdSample = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://batory.studios/#website",
      "url": "https://batory.studios",
      "name": "batory.studios web development",
      "inLanguage": ["pl-PL", "en-US"]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://batory.studios/#organization",
      "name": "batory.studios web development",
      "url": "https://batory.studios",
      "priceRange": "$$$$",
      "knowsAbout": [
        "Web Development",
        "React & TypeScript",
        "Technical SEO & Core Web Vitals",
        "Luxury E-Commerce Platforms"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://batory.studios/#developer",
      "name": "Bator",
      "jobTitle": "Senior Full-Stack Developer & UI/UX Designer"
    }
  ]
}`;

  const copyToClipboard = (text: string, setter: (val: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <section id="seo-inspector" className="py-24 border-t border-[#1a1a1a] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl mb-12">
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

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 p-1.5 bg-[#0c0c0e] border border-[#262626] rounded-xl mb-8 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('vitals')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'vitals'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            <Gauge className="w-4 h-4" />
            <span>{t.tabs.vitals}</span>
          </button>

          <button
            onClick={() => setActiveTab('serp')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'serp'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{t.tabs.preview}</span>
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'schema'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>{t.tabs.schema}</span>
          </button>

          <button
            onClick={() => setActiveTab('integration')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'integration'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>GSC & GA4 Readiness</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="bg-[#09090b] border border-[#262626] rounded-2xl p-6 md:p-8 min-h-[380px] flex flex-col justify-center">
          {activeTab === 'vitals' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-200">
              {t.vitalsList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#0d0d10] border border-[#1f1f1f] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#71717a] mb-3">
                      <span>METRIC 0{idx + 1}</span>
                      <span className="text-white font-medium">{item.status}</span>
                    </div>
                    <div className="text-3xl font-extrabold font-mono text-white tracking-tight mb-2 tabular-nums">
                      {item.score}
                    </div>
                    <div className="text-sm font-semibold text-[#ededed] mb-2">
                      {item.metric}
                    </div>
                  </div>
                  <p className="text-xs text-[#71717a] leading-relaxed pt-3 border-t border-[#1a1a1a]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'serp' && (
            <div className="max-w-2xl mx-auto w-full p-6 rounded-xl bg-[#121215] border border-[#262626] space-y-4 animate-in fade-in duration-200">
              <div className="text-xs font-mono text-[#71717a] mb-2 flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" />
                <span>Symulacja wyniku wyszukiwania Google (Desktop & Mobile SERP)</span>
              </div>

              {/* Google SERP Card Preview */}
              <div className="p-5 bg-black rounded-lg border border-[#222225] space-y-1.5 font-sans">
                <div className="flex items-center gap-2 text-xs text-[#bdc1c6]">
                  <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-[10px] text-black font-bold font-mono">
                    b
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[12px] text-[#9aa0a6]">
                    <span>https://batory.studios</span>
                    <span aria-hidden="true">›</span>
                    <span>web-development</span>
                  </div>
                </div>

                <a
                  href="#"
                  className="text-lg md:text-xl font-medium text-[#8ab4f8] hover:underline block leading-snug cursor-pointer pt-0.5"
                >
                  {t.googlePreviewTitle}
                </a>

                <p className="text-xs md:text-sm text-[#bdc1c6] leading-relaxed">
                  {t.googlePreviewDesc}
                </p>

                <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[#9aa0a6]">
                  <span>Ocena: 5.0 ★★★★★ (48 opinii)</span>
                  <span aria-hidden="true">·</span>
                  <span>Zakres: Usługi programistyczne i design</span>
                </div>
              </div>

              <div className="text-xs text-[#71717a] leading-relaxed pt-2">
                Dzięki precyzyjnie skonfigurowanym znacznikom OpenGraph, meta description i Schema.org, strona uzyskuje najwyższy współczynnik klikalności (CTR) w organicznych wynikach wyszukiwania.
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs text-[#a1a1aa]">
                <span className="font-mono text-[#71717a]">
                  application/ld+json (Schema.org Graph: WebSite + ProfessionalService + Person)
                </span>
                <button
                  onClick={() => copyToClipboard(jsonLdSample, setCopiedSchema)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded bg-[#16161a] border border-[#262626] hover:bg-[#222227] text-white transition-colors"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSchema ? 'Skopiowano!' : 'Kopiuj kod JSON-LD'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-[#050505] border border-[#1f1f1f] text-xs font-mono text-[#d4d4d8] overflow-x-auto leading-relaxed max-h-[300px]">
                {jsonLdSample}
              </pre>

              <p className="text-xs text-[#71717a] font-mono">
                {t.schemaCopyNotice}
              </p>
            </div>
          )}

          {activeTab === 'integration' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200">
              <div className="p-5 rounded-xl bg-[#0e0e11] border border-[#262626] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Google Search Console (GSC) Verification</span>
                  </h4>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<meta name="google-site-verification" content="GSC_VERIFICATION_CODE_PLACEHOLDER" />',
                        setCopiedGSC
                      )
                    }
                    className="text-xs font-mono text-[#a1a1aa] hover:text-white flex items-center gap-1"
                  >
                    {copiedGSC ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedGSC ? 'Skopiowano' : 'Kopiuj tag'}</span>
                  </button>
                </div>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  W pliku <code className="text-white font-mono bg-black/50 px-1 py-0.5 rounded">index.html</code> znajduje się dedykowany tag weryfikacyjny. Wystarczy podmienić wartość atrybutu <code className="text-white font-mono">content</code> na Twój kod uzyskany w konsoli Google.
                </p>
                <div className="p-3 bg-[#050505] rounded-lg border border-[#1f1f1f] text-xs font-mono text-[#d4d4d8] overflow-x-auto">
                  {'<meta name="google-site-verification" content="GSC_VERIFICATION_CODE_PLACEHOLDER" />'}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#0e0e11] border border-[#262626] space-y-3">
                <h4 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-blue-400" />
                  <span>Google Analytics 4 (GA4) Architecture</span>
                </h4>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Skrypt GA4 jest wstępnie osadzony w nagłówku strony z zachowaniem pełnej zgodności z RODO. Aby aktywować śledzenie, wklej swój identyfikator pomiaru (np. <code className="text-white font-mono">G-XXXXXXXXXX</code>) w <code className="text-white font-mono">index.html</code>. Zdarzenia śledzone są po wyrażeniu zgody w banerze cookies.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
