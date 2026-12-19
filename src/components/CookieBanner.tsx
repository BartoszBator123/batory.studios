import React, { useState, useEffect } from 'react';
import { Cookie, X, Check, Shield } from 'lucide-react';
import { Language, CookiePreferences } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface CookieBannerProps {
  language: Language;
  onOpenPrivacy: () => void;
  openManageModal: boolean;
  onCloseManageModal: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  language,
  onOpenPrivacy,
  openManageModal,
  onCloseManageModal,
}) => {
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);

  // Form custom toggles
  const [allowAnalytics, setAllowAnalytics] = useState(false);
  const [allowMarketing, setAllowMarketing] = useState(false);

  const t = TRANSLATIONS[language].cookies;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bator_cookie_consent');
      if (saved) {
        const parsed: CookiePreferences = JSON.parse(saved);
        setPreferences(parsed);
        setAllowAnalytics(parsed.analytics);
        setAllowMarketing(parsed.marketing);
        setIsBannerVisible(false);
      } else {
        // Show after brief natural dwell
        const timer = setTimeout(() => setIsBannerVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsBannerVisible(true);
    }
  }, []);

  useEffect(() => {
    if (openManageModal) {
      setIsCustomizing(true);
    }
  }, [openManageModal]);

  const savePreferences = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem('bator_cookie_consent', JSON.stringify(prefs));
      setPreferences(prefs);
      setIsBannerVisible(false);
      setIsCustomizing(false);
      onCloseManageModal();

      // If user accepted analytics, trigger GA4 consent grant
      if (prefs.analytics && typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('consent', 'update', {
          analytics_storage: 'granted',
        });
      }
    } catch (e) {
      console.error('Error saving cookie preferences', e);
    }
  };

  const handleAcceptAll = () => {
    savePreferences({
      essential: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    });
  };

  const handleEssentialOnly = () => {
    savePreferences({
      essential: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    });
  };

  const handleSaveCustom = () => {
    savePreferences({
      essential: true,
      analytics: allowAnalytics,
      marketing: allowMarketing,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <>
      {/* Non-intrusive bottom banner */}
      {isBannerVisible && !isCustomizing && (
        <div
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 md:left-8 md:max-w-xl z-40 bg-[#0c0c0e] border border-[#262626] rounded-xl p-5 shadow-2xl animate-in slide-in-from-bottom-4 duration-300"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#141418] border border-[#262626] text-white shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>

            <div className="space-y-3 flex-1">
              <p className="text-xs text-[#d4d4d8] leading-relaxed">
                {t.bannerText}{' '}
                <button
                  onClick={onOpenPrivacy}
                  className="text-white underline hover:text-[#e4e4e7] transition-colors"
                >
                  {TRANSLATIONS[language].footer.privacyPolicy}
                </button>
                .
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={handleAcceptAll}
                  className="px-3.5 py-1.5 text-xs font-semibold text-black bg-white rounded-md hover:bg-[#e4e4e7] transition-colors"
                >
                  {t.acceptAll}
                </button>

                <button
                  onClick={handleEssentialOnly}
                  className="px-3.5 py-1.5 text-xs font-medium text-[#d4d4d8] bg-[#141418] hover:bg-[#1c1c22] border border-[#262626] rounded-md transition-colors"
                >
                  {t.essentialOnly}
                </button>

                <button
                  onClick={() => setIsCustomizing(true)}
                  className="px-2.5 py-1.5 text-xs font-mono text-[#71717a] hover:text-white transition-colors"
                >
                  {t.customize}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Customization Modal */}
      {isCustomizing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-lg bg-[#09090b] border border-[#262626] rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f]">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-white" />
                <h3 className="text-base font-bold text-white tracking-tight">
                  {t.modalTitle}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsCustomizing(false);
                  onCloseManageModal();
                }}
                className="p-1.5 text-[#71717a] hover:text-white rounded-md border border-[#222225] bg-[#111114]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              {t.modalDesc}
            </p>

            {/* Cookie Groups */}
            <div className="space-y-4">
              {/* Essential */}
              <div className="p-4 rounded-xl bg-[#0c0c0e] border border-[#1f1f1f] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-white font-mono">
                    {t.essentialName}
                  </div>
                  <div className="text-xs text-[#71717a]">
                    {t.essentialDesc}
                  </div>
                </div>
                <div className="text-xs font-mono text-emerald-400 font-semibold px-2 py-1 rounded bg-emerald-500/10 shrink-0">
                  Wymagane
                </div>
              </div>

              {/* Analytics */}
              <div className="p-4 rounded-xl bg-[#0c0c0e] border border-[#1f1f1f] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-white font-mono">
                    {t.analyticsName}
                  </div>
                  <div className="text-xs text-[#71717a]">
                    {t.analyticsDesc}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAllowAnalytics(!allowAnalytics)}
                  className={`w-11 h-6 rounded-full transition-colors relative shrink-0 p-0.5 ${
                    allowAnalytics ? 'bg-white' : 'bg-[#262626]'
                  }`}
                  aria-pressed={allowAnalytics}
                >
                  <div
                    className={`w-5 h-5 rounded-full transition-transform ${
                      allowAnalytics
                        ? 'bg-black translate-x-5'
                        : 'bg-[#71717a] translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1f1f1f]">
              <button
                onClick={handleEssentialOnly}
                className="px-4 py-2 text-xs font-medium text-[#d4d4d8] hover:text-white bg-[#111114] border border-[#262626] rounded-lg transition-colors"
              >
                {t.essentialOnly}
              </button>
              <button
                onClick={handleSaveCustom}
                className="px-5 py-2 text-xs font-semibold text-black bg-white hover:bg-[#e4e4e7] rounded-lg transition-colors"
              >
                {t.savePreferences}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
