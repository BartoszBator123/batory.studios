import React, { useState } from 'react';
import { ArrowUpRight, Code, Eye } from 'lucide-react';
import { Project, Language } from '../types';
import { PROJECTS } from '../data/projects';
import { TRANSLATIONS } from '../i18n/translations';

interface ProjectsSectionProps {
  language: Language;
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  language,
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<'all' | 'creative' | 'ecommerce' | 'design-system'>('all');
  const t = TRANSLATIONS[language].projects;

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const filterTabs = [
    { id: 'all', label: t.filters.all },
    { id: 'creative', label: t.filters.creative },
    { id: 'ecommerce', label: t.filters.ecommerce },
    { id: 'design-system', label: t.filters['design-system'] },
  ] as const;

  return (
    <section id="projects" className="py-24 border-t border-[#1a1a1a] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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

          {/* Interactive Filter Tabs (Segmented Control) */}
          <div className="flex items-center gap-1 p-1 bg-[#0c0c0e] border border-[#262626] rounded-lg self-start md:self-end overflow-x-auto max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`group relative flex flex-col justify-between rounded-xl border border-[#262626] bg-[#09090b] hover:border-[#404040] transition-all duration-300 overflow-hidden ${
                idx === 0 ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              {/* Media Thumbnail Container */}
              <div
                className="relative aspect-video w-full overflow-hidden bg-[#111114] cursor-pointer"
                onClick={() => onSelectProject(project)}
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter contrast-105 group-hover:scale-102 transition-transform duration-500 ease-out"
                />

                {/* Subtle scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Floating Inspection Trigger */}
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-3 py-1 text-xs font-medium text-black bg-white rounded-md flex items-center gap-1.5 shadow-lg">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t.viewCaseStudy}</span>
                  </span>
                </div>
              </div>

              {/* Content Block */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Clean unboxed metadata with typographic separators */}
                  <div className="flex items-center gap-2 text-xs text-[#71717a] font-mono mb-2.5">
                    <span>{project.categoryLabel[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3
                    onClick={() => onSelectProject(project)}
                    className="text-xl font-bold text-white tracking-tight group-hover:text-[#f4f4f5] cursor-pointer mb-2.5 flex items-center justify-between"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>

                  <p className="text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed mb-6">
                    {project.summary[language]}
                  </p>
                </div>

                {/* Bottom Tech Stack (Unboxed Text with Sliders / Separators) */}
                <div className="pt-4 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#71717a]">
                    {project.techStack.slice(0, 4).map((tech, i) => (
                      <React.Fragment key={tech}>
                        <span className="text-[#a1a1aa]">{tech}</span>
                        {i < Math.min(project.techStack.length, 4) - 1 && (
                          <span aria-hidden="true" className="text-[#3f3f46]">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-mono text-white hover:underline flex items-center gap-1"
                  >
                    <span>{t.viewCaseStudy}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
