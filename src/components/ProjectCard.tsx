import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  customContributionNote?: string;
}

export function ProjectCard({
  project,
  onSelect,
  customContributionNote,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 ${
        project.isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Visual Preview Container */}
      <div
        className={`relative overflow-hidden bg-slate-100 ${
          project.isFeatured
            ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-full'
            : 'aspect-[4/3]'
        }`}
      >
        {!imageError ? (
          <img
            src={project.imagePath}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 p-6 text-center">
            <Layers className="mb-3 h-8 w-8 text-[#2563EB]" />
            <span className="font-display text-lg font-semibold text-slate-900">
              {project.title}
            </span>
            <span className="mt-1 text-xs text-slate-500">{project.category}</span>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          project.isFeatured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          {/* Unboxed Typographic Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
            <span className="font-mono tabular-nums text-slate-700">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.collaborationType}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            {project.isFeatured ? project.description : project.shortSummary}
          </p>

          {project.allowsContributionNotes && (
            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-xs font-semibold text-slate-800">
                {project.collaborationType === 'Collaborative / Referenced Project'
                  ? 'Attribution & Contribution Notes'
                  : 'Team & Individual Contributions'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {customContributionNote || project.defaultContributionNote}
              </p>
            </div>
          )}

          {/* Clean Unboxed Tech Stack List */}
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-medium text-slate-500">Technology Stack</p>
            <p className="mt-1.5 text-sm font-medium text-slate-800">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>View on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <span>
              {project.allowsContributionNotes ? 'Project Details & Contributions' : 'Project Details'}
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
