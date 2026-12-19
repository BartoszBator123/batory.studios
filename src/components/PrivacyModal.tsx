import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface PrivacyModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  isOpen,
  language,
  onClose,
}) => {
  const t = TRANSLATIONS[language].privacy;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#09090b] border border-[#262626] rounded-2xl overflow-hidden shadow-2xl my-auto text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#1f1f1f] bg-[#0c0c0e]">
          <div className="flex items-center gap-2 sm:gap-3 pr-2">
            <div>
              <h2 id="privacy-modal-title" className="text-base sm:text-lg md:text-xl font-bold text-white tracking-tight">
                {t.modalTitle}
              </h2>
              <span className="text-[11px] sm:text-xs font-mono text-[#71717a]">
                {t.lastUpdated}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 text-[#a1a1aa] hover:text-white rounded-lg border border-[#262626] bg-[#141418] transition-colors shrink-0"
            aria-label="Close Privacy Policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 max-h-[70vh] overflow-y-auto">
          {t.sections.map((section, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-sm font-bold text-white font-mono tracking-tight">
                {section.heading}
              </h3>
              <p className="text-xs md:text-sm text-[#a1a1aa] leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-6 border-t border-[#1f1f1f] bg-[#0c0c0e]">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-semibold text-black bg-white rounded-lg hover:bg-[#e4e4e7] transition-colors"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
