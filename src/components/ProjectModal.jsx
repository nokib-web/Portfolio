import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { ProjectVisual } from './Projects';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const tech = Array.isArray(project.techStack)
    ? project.techStack
    : Array.isArray(project.tech)
      ? project.tech
      : [];
  const github = project.githubLink || project.codeLink;
  const live = project.liveLink && project.liveLink !== '#' ? project.liveLink : '';

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface)]/92 border border-[var(--border)] text-[var(--text)] hover:bg-[var(--bg)] transition-colors shadow-sm"
        >
          <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <ProjectVisual project={project} className="aspect-[16/9]" />

        <div className="p-6 sm:p-8">
          <p className="text-[13px] font-medium text-[var(--accent)]">
            {[project.role, project.projectType].filter(Boolean).join(' · ') || 'Project'}
          </p>

          <h2 id="project-modal-title" className="font-heading text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] mt-1">
            {project.title}
          </h2>

          {tech.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-[12px] font-medium text-[var(--text-secondary)] bg-[var(--bg)] border border-[var(--border)]"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          <p className="mt-5 text-[15px] sm:text-[16px] text-[var(--text-secondary)] leading-[1.72]">
            {project.description}
          </p>

          {Array.isArray(project.keyPoints) && project.keyPoints.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[var(--border)]">
              <h3 className="font-heading text-[15px] font-semibold mb-3">Key highlights</h3>
              <ul className="space-y-2.5">
                {project.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] sm:text-[15px] text-[var(--text-secondary)]">
                    <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(live || github) && (
            <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-wrap gap-3">
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15px] font-medium transition-colors"
                >
                  <span>Visit website</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--text-secondary)]/60 text-[15px] font-medium transition-colors"
                >
                  <FaGithub className="w-4 h-4" aria-hidden="true" />
                  <span>Source code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProjectModal;
