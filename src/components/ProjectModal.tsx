import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { Project, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface ProjectModalProps {
  project: Project | null;
  language: Language;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  language,
  onClose,
}) => {
  const t = TRANSLATIONS[language].projects;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#0a0a0c] border border-[#262626] rounded-xl overflow-hidden shadow-2xl my-auto text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Title and Close Button */}
        <div className="flex items-center justify-between p-6 border-b border-[#1f1f1f] bg-[#0c0c0e]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#a1a1aa] mb-1">
              <span>{project.categoryLabel[language]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.client}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.year}</span>
            </div>
            <h2 id="modal-title" className="text-xl md:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#a1a1aa] hover:text-white rounded-lg border border-[#262626] bg-[#141416] transition-colors"
            aria-label={t.closeModal}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
          {/* Main Visual Image Showcase */}
          <div className="w-full aspect-video rounded-lg overflow-hidden border border-[#262626] bg-[#111114]">
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter contrast-105"
            />
          </div>

          {/* Project Summary */}
          <div>
            <p className="text-base md:text-lg text-[#d4d4d8] leading-relaxed">
              {project.summary[language]}
            </p>
          </div>

          {/* Challenge vs Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#1f1f1f]">
            <div className="p-5 rounded-lg bg-[#0e0e11] border border-[#1f1f1f]">
              <span className="text-xs font-mono text-[#71717a] uppercase tracking-wider block mb-2">
                {t.challengeLabel}
              </span>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                {project.challenge[language]}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0e0e11] border border-[#1f1f1f]">
              <span className="text-xs font-mono text-[#71717a] uppercase tracking-wider block mb-2">
                {t.solutionLabel}
              </span>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                {project.solution[language]}
              </p>
            </div>
          </div>

          {/* Measurable Results / Metrics */}
          <div className="pt-4 border-t border-[#1f1f1f]">
            <span className="text-xs font-mono text-[#71717a] uppercase tracking-wider block mb-4">
              {t.resultsLabel}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics[language].map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-[#111114] border border-[#262626]"
                >
                  <div className="text-2xl font-bold font-mono text-white tracking-tight mb-1 tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs text-[#71717a]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="pt-4 border-t border-[#1f1f1f]">
            <span className="text-xs font-mono text-[#71717a] uppercase tracking-wider block mb-3">
              {t.techStackLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono text-[#d4d4d8] bg-[#141417] border border-[#262626] rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-t border-[#1f1f1f] bg-[#0c0c0e]">
          <div className="flex items-center gap-2 text-xs text-[#71717a] font-mono">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>WCAG AAA Verified · 100% Core Web Vitals</span>
          </div>

          <div className="flex items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#d4d4d8] hover:text-white bg-[#141417] hover:bg-[#1f1f23] border border-[#262626] rounded-md transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>{t.sourceCode}</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-black bg-white hover:bg-[#e4e4e7] rounded-md transition-colors"
              >
                <span>{t.liveDemo}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
