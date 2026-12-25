import { useState } from 'react';
import { fetchProjects } from '../api';
import type { Project } from '../types';

interface PortfolioProps {
  initialProjects: Project[];
  liveDb: boolean;
  onOpenProject: (project: Project) => void;
}

type FilterKey = 'all' | 'coded' | 'designed';

const TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'coded', label: 'CODED' },
  { key: 'designed', label: 'DESIGNED' },
];

export function Portfolio({ initialProjects, liveDb, onOpenProject }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<FilterKey>('all');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [loading, setLoading] = useState(false);
  const [tappedSlug, setTappedSlug] = useState<string | null>(null);

  const handleTabChange = async (tab: FilterKey) => {
    setActiveTab(tab);
    setTappedSlug(null);
    if (liveDb) {
      setLoading(true);
      try {
        const filtered = await fetchProjects(tab);
        setProjects(filtered);
      } catch {
        setProjects(
          tab === 'all'
            ? initialProjects
            : initialProjects.filter((p) => p.tags.includes(tab))
        );
      } finally {
        setLoading(false);
      }
    } else {
      setProjects(
        tab === 'all'
          ? initialProjects
          : initialProjects.filter((p) => p.tags.includes(tab))
      );
    }
  };

  const visibleProjects =
    activeTab === 'all' && !loading ? initialProjects : projects;

  return (
    <section className="portfolio" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="portfolio__banner">
        <h2 id="portfolio-heading" className="boxed-title boxed-title--transparent">
          PORTFOLIO
        </h2>
      </div>

      <div className="portfolio__filter-bar" role="tablist" aria-label="Filter portfolio projects">
        <div className="portfolio__tabs">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-pressed={isActive}
                className={`portfolio__tab ${isActive ? 'portfolio__tab--active' : ''}`}
                onClick={() => handleTabChange(tab.key)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="portfolio__grid">
        {loading ? (
          <div className="portfolio__empty">Loading projects...</div>
        ) : visibleProjects.length === 0 ? (
          <div className="portfolio__empty">No projects match this filter.</div>
        ) : (
          visibleProjects.map((project) => {
            const showAlways = Boolean(project.defaultHover) || tappedSlug === project.slug;
            return (
              <article
                key={project._id ?? project.slug}
                className={`project-tile ${showAlways ? 'project-tile--always-overlay' : ''}`}
                onClick={() =>
                  setTappedSlug((prev) => (prev === project.slug ? null : project.slug))
                }
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="project-tile__img"
                  loading="lazy"
                />
                <div className="project-tile__overlay">
                  <span className="project-tile__tags">{project.subtitle}</span>
                  <h3 className="project-tile__title">{project.title}</h3>
                  <p className="project-tile__desc">{project.description}</p>
                  <div className="project-tile__actions" onClick={(e) => e.stopPropagation()}>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bar-btn bar-btn--light bar-btn--compact"
                      >
                        DEMO
                      </a>
                    )}
                    <button
                      type="button"
                      className="bar-btn bar-btn--light bar-btn--compact"
                      onClick={() => onOpenProject(project)}
                    >
                      MORE
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="portfolio__bottom-bar">And many more to come!</div>
    </section>
  );
}
