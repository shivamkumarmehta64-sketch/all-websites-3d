import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { DispatchSection } from './components/DispatchSection';
import { FlagshipGrid } from './components/FlagshipGrid';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MatrixSection } from './components/MatrixSection';
import { TelemetryLab } from './components/TelemetryLab';
import { FeedbackRatingSection } from './components/FeedbackRatingSection';
import { ProjectCategory, ProjectItem, ReleasesPayload } from './data/projects';

export function App() {
  const [activeNav, setActiveNav] = useState('overview');
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [releasesData, setReleasesData] = useState<ReleasesPayload | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('./data/releases.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ReleasesPayload | null) => {
        if (!cancelled && data) setReleasesData(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectNav = (id: string, filter?: ProjectCategory) => {
    setActiveNav(id);
    if (filter) setActiveFilter(filter);
  };

  const publicReposCount = releasesData?.publicRepos ?? 13;
  const selectedRelease = selectedProject ? releasesData?.repos?.[selectedProject.repo] : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-background font-body text-on-surface min-h-screen selection:bg-primary-fixed selection:text-white">
        <Header activeNav={activeNav} onSelectNav={handleSelectNav} />
        <main className="w-full bg-background min-h-[calc(100vh-28rem)]">
          <Hero publicReposCount={publicReposCount} />
          <TelemetryLab />
          <FlagshipGrid
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onInspect={setSelectedProject}
            releasesData={releasesData}
          />
          <MatrixSection />
          <FeedbackRatingSection />
          <DispatchSection publicReposCount={publicReposCount} />
        </main>
        <Footer onFilterChange={setActiveFilter} />
        <CaseStudyModal
          project={selectedProject}
          release={selectedRelease}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
