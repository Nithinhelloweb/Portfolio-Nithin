import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { AdminModal } from './components/AdminModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ItBerries } from './components/ItBerries';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { ProjectModal, type ModalPayload } from './components/ProjectModal';
import { Skills } from './components/Skills';
import { loadPortfolio } from './store';
import type { PortfolioPayload, Project } from './types';

export default function App() {
  const [data, setData] = useState<PortfolioPayload>(() => loadPortfolio());
  const [modal, setModal] = useState<ModalPayload | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const reloadData = useCallback(() => {
    setData(loadPortfolio());
  }, []);

  useEffect(() => {
    document.title = `${data.profile.name} — ${data.profile.role}`;
  }, [data.profile.name, data.profile.role]);

  const handleOpenProject = (project: Project) => {
    setModal({
      kicker: project.subtitle,
      title: project.title,
      body: project.fullCaseStudy || project.description,
      imageUrl: project.imageUrl,
      techStack: project.techStack,
      demoUrl: project.demoUrl,
      repoUrl: project.repoUrl,
    });
  };

  const handleOpenItBerries = () => {
    setModal({
      kicker: 'Featured Organization',
      title: data.profile.itBerriesTitle,
      body: data.profile.itBerriesFullText,
      techStack: ['UI/UX', 'Front-end Engineering', 'Teamwork', 'Events'],
    });
  };

  return (
    <>
      <Navbar logoText={data.profile.logoText} />

      <main>
        <Hero profile={data.profile} />

        <ItBerries profile={data.profile} onReadMore={handleOpenItBerries} />

        <div className="radial-surface">
          <About profile={data.profile} />
          <Skills skills={data.skills} />
        </div>

        <Portfolio
          initialProjects={data.projects}
          onOpenProject={handleOpenProject}
        />

        <div className="radial-surface">
          <Contact profile={data.profile} />
        </div>
      </main>

      <Footer profile={data.profile} onOpenAdmin={() => setAdminOpen(true)} />

      <ProjectModal data={modal} onClose={() => setModal(null)} />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        profile={data.profile}
        skills={data.skills}
        projects={data.projects}
        onDataChanged={reloadData}
      />
    </>
  );
}
