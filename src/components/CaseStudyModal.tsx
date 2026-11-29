import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { ProjectItem, ReleaseEntry } from '../data/projects';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  release?: ReleaseEntry;
  onClose: () => void;
}

export function CaseStudyModal({ project, release, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const downloadUrl = release?.downloadUrl || project?.defaultDownloadUrl;
  const downloadLabel = project?.defaultDownloadLabel;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-primary/45 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            key="case-study-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface-container-lowest border-4 border-primary shadow-[10px_10px_0px_#0B0F17] p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-primary pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2 py-0.5 ${
                      project.badgeLeftVariant === 'secondary' ? 'bg-secondary' : 'bg-primary'
                    } text-background font-mono text-xs font-bold uppercase`}
                  >
                    {project.badgeLeft}
                  </span>
                  <span className="font-mono text-xs font-bold text-on-surface-variant uppercase">
                    {release?.version ? `${release.version} RELEASE` : project.badgeRight}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-headline font-black text-2xl sm:text-3xl text-primary uppercase leading-tight"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="w-10 h-10 shrink-0 bg-surface-container border-2 border-primary flex items-center justify-center shadow-[2px_2px_0px_#0B0F17] hover:bg-primary hover:text-background transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {project.detailImg && (
              <div className="border-2 border-primary bg-surface-container overflow-hidden shadow-[4px_4px_0px_#0B0F17]">
                <img
                  src={project.detailImg}
                  alt={`${project.title} architecture preview`}
                  className="w-full h-56 sm:h-64 object-cover object-top block"
                />
              </div>
            )}

            <p className="font-body text-sm sm:text-base text-on-surface leading-relaxed">
              {project.description}
            </p>

            {(project.highlights || project.bullets) && (
              <div className="bg-surface-container border-2 border-primary p-4 space-y-2">
                <div className="font-mono text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-primary-fixed" />
                  <span>Architecture &amp; Verification Highlights</span>
                </div>
                <ul className="font-mono text-xs space-y-1.5 text-on-surface">
                  {(project.highlights || project.bullets || []).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t-2 border-primary">
              {downloadUrl && downloadLabel && (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn-yellow brutal-btn-tactile px-4 py-2 bg-primary-fixed text-white font-headline font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[3px_3px_0px_#0B0F17] hover:bg-primary transition-colors"
                >
                  {downloadLabel}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn-yellow brutal-btn-tactile px-4 py-2 bg-primary-fixed text-white font-headline font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[3px_3px_0px_#0B0F17] hover:bg-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{project.liveLabel || 'Launch Live'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn-tactile px-4 py-2 bg-surface-container-high text-primary font-headline font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[3px_3px_0px_#0B0F17] hover:bg-primary hover:text-background transition-colors"
                >
                  GitHub →
                </a>
              )}
              {project.isPrivate && (
                <span className="px-3 py-2 bg-surface-container-high text-primary font-mono font-bold text-xs uppercase border-2 border-primary">
                  Private Repository
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
