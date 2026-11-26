import { useState } from 'react';
import type { MouseEvent } from 'react';
import { AdditionalProjects } from './components/AdditionalProjects';
import { FeaturedSpotlight } from './components/FeaturedSpotlight';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from './data/projects';
import { SITE_PROFILE } from './data/site';
import { useResumeDownload } from './hooks/useResumeDownload';
import type { Project } from './types/project';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { status, handleResumeClick, dismissNotice } = useResumeDownload(
    SITE_PROFILE.resumePath
  );

  const handleNavResumeClick = async (event?: MouseEvent<HTMLElement>) => {
    await handleResumeClick(event);
    const heroEl = document.getElementById('top');
    heroEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0A090F] text-[#F4F3F8]">
      <Header profile={SITE_PROFILE} onResumeClick={handleNavResumeClick} />

      <main className="flex-1">
        <Hero
          profile={SITE_PROFILE}
          resumeStatus={status}
          onResumeClick={handleResumeClick}
          onDismissResumeNotice={dismissNotice}
        />

        <FeaturedSpotlight
          projects={FEATURED_PROJECTS}
          onSelectProject={setSelectedProject}
        />

        <AdditionalProjects
          projects={ADDITIONAL_PROJECTS}
          onSelectProject={setSelectedProject}
        />
      </main>

      <Footer profile={SITE_PROFILE} onResumeClick={handleNavResumeClick} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
