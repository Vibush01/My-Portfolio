import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useData } from '../context/DataContext';
import CornerDots from '../components/CornerDots';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const { data } = useData();
  const projects = data?.projects || [];

  const project = projects.find((p) => String(p.id) === projectId);

  const relatedProjects = project
    ? projects
        .filter((p) => p.id !== project.id)
        .map((p) => ({
          ...p,
          relevance: (p.tags || []).filter((t) =>
            (project.tags || []).includes(t)
          ).length,
        }))
        .sort((a, b) => b.relevance - a.relevance)
        .slice(0, 2)
    : [];

  if (!project) {
    return (
      <div className="animate-in fade-in duration-700 py-16">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-muted hover:text-fg mb-10 transition-colors uppercase tracking-widest text-xs"
        >
          ← BACK TO PROJECTS
        </Link>
        <h1 className="font-mono text-3xl font-bold tracking-tight text-fg mb-3">
          Project not found
        </h1>
        <p className="text-muted text-sm mb-6">
          The project you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-lg bg-fg text-bg px-4 py-2.5 text-sm font-medium hover:opacity-85 transition-opacity"
        >
          Browse all projects <ArrowUpRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full animate-in fade-in duration-700">
      <Helmet>
        <title>
          {project.title} | {data?.hero?.name || 'Vivek Kumar'}
        </title>
        <meta name="description" content={project.description} />
      </Helmet>

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-muted hover:text-fg mb-10 transition-colors uppercase tracking-widest text-xs"
      >
        ← BACK TO PROJECTS
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-6 mb-5 font-mono text-xs uppercase">
          <div className="flex items-center gap-2">
            <span className="text-dim">TYPE</span>
            <span className="text-border">{'//'}</span>
            <span className="text-accent font-medium">{project.subtitle}</span>
          </div>
          {(project.status || project.featured) && (
            <div className="flex items-center gap-2">
              <span className="text-dim">STATUS</span>
              <span className="text-border">{'//'}</span>
              <span className="text-fg font-medium uppercase">
                {project.status || 'FEATURED'}
              </span>
            </div>
          )}
        </div>

        <h1 className="font-mono text-3xl md:text-5xl font-bold mb-5 text-fg tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-muted leading-relaxed mb-6 max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-7">
          {(project.tags || []).map((tag) => (
            <span
              key={tag}
              className="border border-border rounded-md px-2.5 py-1 text-xs font-mono text-fg/90 bg-surface"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fg text-bg px-4 py-2.5 text-sm font-medium hover:opacity-85 transition-opacity"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-fg hover:border-dim transition-colors"
            >
              <SiGithub size={14} /> Source Code
            </a>
          )}
        </div>
      </header>

      <div className="relative border border-dashed border-border bg-surface/40 p-2 mb-12">
        <CornerDots />
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full max-h-[420px] object-cover"
          />
        ) : (
          <div
            className="h-64 flex items-center justify-center font-mono text-6xl font-bold text-fg/20"
            style={{
              background: `linear-gradient(135deg, ${project.gradient?.[0] || '#3f66d6'}22, ${project.gradient?.[1] || '#5b8cff'}22)`,
            }}
          >
            {project.title?.charAt(0)}
          </div>
        )}
      </div>

      {project.features?.length > 0 && (
        <section className="border-t border-border pt-8 mb-14">
          <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg mb-6">
            Key features &amp; architecture
          </h2>
          <ul className="flex flex-col gap-4 text-[0.95rem] leading-[1.8] text-muted">
            {project.features.map((feature, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1 inline-flex items-center justify-center w-5 h-5 shrink-0 rounded-full border border-dashed border-border font-mono text-[0.65rem] text-accent">
                  {index + 1}
                </span>
                <span className="text-fg/90">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="border-t border-border pt-8">
          <h2 className="font-mono text-sm uppercase tracking-widest text-muted mb-5">
            Related builds
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/projects/${rel.id}`}
                className="group border border-border bg-surface p-5 hover:border-accent transition-colors flex flex-col"
              >
                <span className="font-mono text-xs text-muted mb-2">
                  {rel.subtitle}
                </span>
                <h3 className="font-mono text-lg font-bold text-fg group-hover:text-accent transition-colors mb-2">
                  {rel.title}
                </h3>
                <p className="text-sm text-muted line-clamp-2 flex-1 mb-4">
                  {rel.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-fg group-hover:text-accent">
                  Explore build <ArrowUpRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
