import { AnimatePresence, motion } from 'motion/react';
import { Eye } from 'lucide-react';
import { sectionVariants } from './sectionVariants';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ReleaseEntry,
  ReleasesPayload
} from '../data/projects';

interface FlagshipGridProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
  onInspect: (project: ProjectItem) => void;
  releasesData: ReleasesPayload | null;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems (8)' },
  { id: 'desktop', label: 'Native & Desktop (3)' },
  { id: 'web', label: 'Systems & Web (2)' },
  { id: 'security', label: 'AI, PQC & Forensics (3)' }
];

function formatBytes(bytes?: number) {
  if (!bytes || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  return Math.round(bytes / 1024) + ' KB';
}

export function FlagshipGrid({
  activeFilter,
  onFilterChange,
  onInspect,
  releasesData
}: FlagshipGridProps) {
  const repos = releasesData?.repos ?? {};
  const visibleProjects =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  const syncText = releasesData?.generatedAt
    ? `RELEASES SYNCED: ${releasesData.generatedAt.split('T')[0]} • ${
        releasesData.publicRepos || Object.keys(repos).length
      } PUBLIC REPOS`
    : 'RELEASES: STATIC FALLBACK';

  return (
    <motion.section
      className="w-full px-4 lg:px-8 py-16 bg-background border-b-4 border-primary scroll-mt-36"
      id="flagship"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-primary pb-4">
          <div>
            <span className="font-mono text-xs font-bold text-secondary uppercase tracking-widest">
              // PRIMARY CODEX • 8 VERIFIED REPOSITORIES
            </span>
            <h2 className="font-headline font-black text-3xl lg:text-5xl uppercase tracking-tight text-primary">
              Flagship Systems &amp; Native Runtimes
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <span
              className="px-2.5 py-1 bg-surface-container border border-primary font-mono text-[11px] font-bold uppercase"
              id="releases-sync-badge"
            >
              {syncText}
            </span>
            <p className="font-mono text-xs text-on-surface-variant uppercase max-w-md text-left md:text-right">
              Direct implementation of native client architecture, deterministic scientific pipelines, and post-quantum
              cryptosystems.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container border-2 border-primary p-3 shadow-[4px_4px_0px_#0B0F17]">
          <div className="flex flex-wrap items-center gap-2" id="project-filter-bar">
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  className={`filter-pill relative px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 border-primary cursor-pointer transition-colors ${
                    selected
                      ? 'text-blue-300'
                      : 'bg-surface-container-lowest text-primary hover:bg-primary-fixed hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="active-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-primary shadow-[2px_2px_0px_#1D4ED8] z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
          <span
            className="font-mono text-[11px] text-on-surface-variant uppercase font-bold"
            id="project-count-label"
          >
            SHOWING {visibleProjects.length} / {PROJECTS.length} REPOSITORIES
          </span>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6" id="projects-bento-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const release: ReleaseEntry | undefined = repos[project.repo];
              const downloadUrl = release?.downloadUrl || project.defaultDownloadUrl;
              const zipUrl = release?.zipUrl || project.defaultZipUrl;
              const shaUrl = release?.shaUrl || project.defaultShaUrl;
              const versionBadge = release?.version ? `${release.version} RELEASE` : project.badgeRight;
              const sizeStr = formatBytes(release?.assetSizeBytes);
              const isZip = release?.assetName?.toLowerCase().endsWith('.zip');
              const downloadLabel = release?.downloadUrl
                ? `↓ ${isZip ? 'ZIP' : 'Setup'} (${sizeStr || release.version})`
                : project.defaultDownloadLabel;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className={`project-card brutal-card-tactile ${
                    project.featured ? 'md:col-span-2 p-6 lg:p-8' : 'p-6'
                  } bg-surface-container-lowest border-2 border-primary shadow-[6px_6px_0px_#0B0F17] flex flex-col justify-between relative`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-primary pb-3 mb-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2.5 py-0.5 ${
                            project.badgeLeftVariant === 'secondary' ? 'bg-secondary' : 'bg-primary'
                          } text-background font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#0B0F17]`}
                        >
                          {project.badgeLeft}
                        </span>
                        {project.subBadge && (
                          <span className="px-2.5 py-1 bg-primary-fixed text-white font-mono text-xs font-bold uppercase border border-primary shadow-[2px_2px_0px_#0B0F17]">
                            {project.subBadge}
                          </span>
                        )}
                        {typeof release?.stars === 'number' && project.featured && (
                          <span className="px-2 py-1 bg-surface-container border border-primary font-mono text-[11px] font-bold uppercase">
                            ★ {release.stars}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs font-bold text-primary uppercase">{versionBadge}</span>
                    </div>

                    <h3
                      className={`font-headline font-black ${
                        project.featured ? 'text-3xl lg:text-4xl' : 'text-2xl'
                      } text-primary uppercase leading-tight mb-3`}
                    >
                      {project.title}
                    </h3>
                    <p className="font-body text-base sm:text-lg text-on-surface font-medium leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {project.specs && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 mb-4">
                        {project.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="bg-surface-container p-3.5 border-2 border-primary hover:bg-surface-bright transition-colors"
                          >
                            <div className="font-mono text-xs text-on-surface-variant font-bold uppercase">
                              {spec.label}
                            </div>
                            <div className="font-headline font-black text-xl lg:text-2xl text-primary">{spec.value}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {project.bullets && (
                      <ul className="bg-surface-container p-3.5 border-2 border-primary font-mono text-xs sm:text-sm space-y-2 mb-3 font-semibold">
                        {project.bullets.map((b) => (
                          <li key={b} className="text-on-surface">
                            • {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t-2 border-primary mt-4 flex flex-wrap items-center justify-between gap-2">
                    {project.tags && (
                      <div className="flex flex-wrap gap-2 font-mono text-xs">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-surface-container-high border border-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {project.footerLabel && (
                      <span className="font-mono text-[11px] text-on-surface-variant font-bold uppercase">
                        {project.footerLabel}
                      </span>
                    )}

                    <div className="flex flex-wrap items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() => onInspect(project)}
                        className="brutal-btn-tactile px-3 py-1.5 bg-surface-container text-primary font-headline font-bold text-xs uppercase tracking-wider border border-primary shadow-[2px_2px_0px_#0B0F17] hover:bg-primary hover:text-background transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                      {downloadUrl && downloadLabel && (
                        <a
                          className="brutal-btn-yellow brutal-btn-tactile px-3 py-1.5 bg-primary-fixed text-white font-headline font-bold text-xs uppercase tracking-wider border border-primary shadow-[2px_2px_0px_#0B0F17] hover:bg-primary hover:text-background transition-colors"
                          href={downloadUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {downloadLabel}
                        </a>
                      )}
                      {zipUrl && (
                        <a
                          className="brutal-btn-tactile px-2.5 py-1.5 bg-surface-container-high hover:bg-primary hover:text-background text-primary font-mono font-bold text-[11px] uppercase border border-primary shadow-[2px_2px_0px_#0B0F17] transition-colors"
                          href={zipUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          ZIP
                        </a>
                      )}
                      {shaUrl && (
                        <a
                          className="brutal-btn-tactile px-2.5 py-1.5 bg-surface-container-high hover:bg-primary hover:text-background text-primary font-mono font-bold text-[11px] uppercase border border-primary shadow-[2px_2px_0px_#0B0F17] transition-colors"
                          href={shaUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          SHA256
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          className="brutal-btn-yellow brutal-btn-tactile px-3 py-1.5 bg-primary-fixed text-white font-headline font-bold text-xs uppercase tracking-wider border border-primary shadow-[2px_2px_0px_#0B0F17] hover:bg-primary hover:text-background transition-colors"
                          href={project.liveUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {project.liveLabel || 'Live →'}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          className="brutal-btn-tactile px-3 py-1.5 bg-surface-container-high hover:bg-primary hover:text-background text-primary font-headline font-bold text-xs uppercase tracking-wider border border-primary shadow-[2px_2px_0px_#0B0F17] transition-colors"
                          href={project.githubUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          GitHub →
                        </a>
                      )}
                      {project.isPrivate && (
                        <span className="px-3 py-1.5 bg-surface-container-high text-primary font-headline font-bold text-xs uppercase tracking-wider border border-primary">
                          Private Repo
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
