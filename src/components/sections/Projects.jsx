import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useData } from '../../context/DataContext';
import CornerDots from '../CornerDots';

export default function Projects() {
  const { data } = useData();
  const projects = data?.projects || [];
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  if (featuredProjects.length === 0) return null;

  return (
    <section id="projects" className="mb-16 border-t border-border pt-7">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg">
          Featured builds
        </h2>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors"
        >
          See all ({projects.length}) <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {featuredProjects.map((project, idx) => (
          <article
            key={project.id || idx}
            className="relative group flex flex-col min-w-0 border border-dashed border-border bg-surface/40 p-5 hover:border-accent transition-colors"
          >
            <CornerDots />
            <div className="flex items-center justify-between gap-2 text-xs text-muted mb-3">
              <span className="font-mono text-accent">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-wider text-dim">
                {project.subtitle}
              </span>
            </div>

            <Link
              to={`/projects/${project.id}`}
              className="font-mono text-lg font-bold tracking-tight text-fg group-hover:text-accent transition-colors mb-2"
            >
              {project.title}
            </Link>

            <p className="text-sm text-muted leading-relaxed mb-5 flex-1 line-clamp-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-dim font-mono mb-4">
              {(project.tags || []).slice(0, 4).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border text-xs">
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1 text-fg hover:text-accent transition-colors"
              >
                Details <ArrowUpRight size={13} />
              </Link>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-accent transition-colors"
                >
                  Live <ArrowUpRight size={13} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-accent transition-colors"
                >
                  <SiGithub size={12} /> Source
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
