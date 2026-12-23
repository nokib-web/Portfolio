import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectModal from './ProjectModal';
import { appConfig } from '../config';
import { SHARED_PROJECTS } from '../data/siteContent';

function normalizeKey(str) {
  return String(str || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}

const EXCLUDED_SLUGS = new Set(['upayache', 'nratlabs']);

function buildArchiveList(apiList, fallbackList) {
  const byKey = new Map();

  for (const item of fallbackList) {
    const key = normalizeKey(item.slug || item.title);
    if (!key || EXCLUDED_SLUGS.has(key)) continue;
    byKey.set(key, item);
  }

  if (Array.isArray(apiList)) {
    for (const item of apiList) {
      const key = normalizeKey(item.slug || item.title);
      if (!key || EXCLUDED_SLUGS.has(key)) continue;
      if (byKey.has(key)) {
        const base = byKey.get(key);
        byKey.set(key, {
          ...base,
          ...item,
          techStack: Array.isArray(item.techStack)
            ? item.techStack
            : Array.isArray(item.tech)
              ? item.tech
              : base.techStack || [],
          githubLink: item.githubLink || item.codeLink || base.githubLink || '',
        });
      } else {
        byKey.set(key, {
          ...item,
          techStack: Array.isArray(item.techStack)
            ? item.techStack
            : Array.isArray(item.tech)
              ? item.tech
              : [],
          githubLink: item.githubLink || item.codeLink || '',
        });
      }
    }
  }

  return [...byKey.values()];
}

const ProjectArchive = () => {
  const [apiProjects, setApiProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/api/projects?personaId=developer`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API unavailable'))))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setApiProjects(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const archiveProjects = useMemo(
    () => buildArchiveList(apiProjects, SHARED_PROJECTS),
    [apiProjects]
  );
  const visible = showAll ? archiveProjects : archiveProjects.slice(0, 6);

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
            07 / Archive
          </p>
          <h2 className="heading-section text-[var(--text)]">
            Project archive<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Earlier builds, experiments and full-stack applications preserved from my archive ({archiveProjects.length}).
          </p>
        </div>

        {archiveProjects.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="text-[13.5px] font-medium text-[var(--accent)] hover:underline underline-offset-4 shrink-0 self-start sm:self-end"
          >
            {showAll ? 'Show fewer' : `Show all ${archiveProjects.length}`}
          </button>
        )}
      </div>

      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {visible.map((proj, idx) => {
          const live = proj.liveLink && proj.liveLink !== '#';
          const github = proj.githubLink || proj.codeLink;
          const tech = Array.isArray(proj.techStack) ? proj.techStack : [];
          return (
            <div
              key={proj._id || proj.slug || idx}
              className="group py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center"
            >
              <div className="md:col-span-4 min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="font-heading text-[16.5px] font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors text-left truncate max-w-full"
                >
                  {proj.title}
                </button>
              </div>

              <div className="md:col-span-3 min-w-0">
                <p className="text-[13.5px] text-[var(--text-secondary)] truncate">
                  {proj.projectType || proj.role || proj.category}
                </p>
              </div>

              <div className="hidden lg:block lg:col-span-3 min-w-0">
                <p className="text-[12.5px] text-[var(--text-secondary)] truncate">
                  {tech.slice(0, 3).join(' · ')}
                </p>
              </div>

              <div className="md:col-span-5 lg:col-span-2 flex items-center md:justify-end gap-4 text-[13px] font-medium">
                {live && (
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} live website`}
                    className="inline-flex items-center gap-0.5 text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} source code`}
                    className="text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="text-[var(--accent)] hover:underline underline-offset-4"
                >
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default ProjectArchive;
