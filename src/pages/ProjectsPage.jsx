import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useData } from '../context/DataContext';
import SectionHeader from '../components/SectionHeader';
import CornerDots from '../components/CornerDots';

export default function ProjectsPage() {
  const { data } = useData();
  const projects = data?.projects || [];

  const featuredProjects = projects.filter((p) => p.featured);
  const moreBuilds = projects.filter((p) => !p.featured);

  return (
    <div className="animate-in fade-in duration-700">
      <Helmet>
        <title>Projects | {data?.hero?.name || 'Vivek Kumar'}</title>
        <meta
          name="description"
          content="A few things I've built, from full-stack platforms to real-time dashboards."
        />
      </Helmet>

      <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight mb-3 uppercase text-fg">
        PROJECTS
      </h1>
      <p className="text-muted mb-10">
        A selection of full-stack applications, dashboards, and engineering builds.
      </p>

      <SectionHeader label="Projects" index="02/04" />

      {featuredProjects.length > 0 && (
        <section aria-label="Featured projects" className="flex flex-col gap-6 mb-14">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.id || idx}
              className="relative border border-dashed border-border bg-bg hover:border-accent transition-colors"
            >
              <CornerDots />
              <div className="grid md:grid-cols-[1.15fr_0.85fr]">
                <div className="min-w-0 p-6 sm:p-7 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted mb-5 font-mono">
                    <span className="text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{project.subtitle}</span>
                  </div>
                  <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg leading-snug mb-4">
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed max-w-md mb-5 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted font-mono mb-7">
                    {(project.tags || []).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <Link
                      to={`/projects/${project.id}`}
                      className="group inline-flex items-center gap-1.5 text-sm text-fg hover:text-accent transition-colors"
                    >
                      Explore the build
                      <ArrowUpRight
                        size={15}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </Link>
                    <a
                      href={`#build-${project.id}`}
                      className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-accent transition-colors"
                    >
                      <ArrowDown size={12} /> Deep dive
                    </a>
                    {project.live && project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors"
                      >
                        <ExternalLink size={12} /> Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors"
                      >
                        <SiGithub size={12} /> Source
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t md:border-t-0 md:border-l border-border bg-surface p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-widest text-muted">
                    <span>Preview</span>
                    <span className="text-accent">
                      {project.status || 'Featured'}
                    </span>
                  </div>

                  {project.image ? (
                    <Link
                      to={`/projects/${project.id}`}
                      className="block overflow-hidden border border-border bg-bg group"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                    </Link>
                  ) : (
                    <div
                      className="h-44 border border-border flex items-center justify-center font-mono text-4xl font-bold text-fg/25"
                      style={{
                        background: `linear-gradient(135deg, ${project.gradient?.[0] || '#3f66d6'}22, ${project.gradient?.[1] || '#5b8cff'}22)`,
                      }}
                    >
                      {project.title?.charAt(0)}
                    </div>
                  )}

                  {project.features?.length > 0 && (
                    <p className="font-mono text-[0.68rem] text-muted leading-relaxed">
                      {project.features[0]}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {moreBuilds.length > 0 && (
        <section aria-labelledby="more-builds" className="mb-16">
          <h2
            id="more-builds"
            className="font-mono text-sm uppercase tracking-widest text-muted mb-5"
          >
            More builds
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {moreBuilds.map((build) => (
              <article
                key={build.id || build.title}
                className="group flex flex-col min-w-0 border border-border bg-surface p-5 sm:p-6 hover:border-accent transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-muted font-mono">
                  <span>{build.subtitle}</span>
                  <span className="text-[0.65rem] uppercase tracking-wider text-accent">
                    {build.status || (build.featured ? 'Featured' : 'Built')}
                  </span>
                </div>
                <Link
                  to={`/projects/${build.id}`}
                  className="font-mono text-lg font-bold tracking-tight mb-3 text-fg group-hover:text-accent transition-colors"
                >
                  {build.title}
                </Link>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                  {build.description}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-dim font-mono">
                  {(build.tags || []).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-4 mt-4 border-t border-border">
                  <Link
                    to={`/projects/${build.id}`}
                    className="inline-flex items-center gap-1 text-xs text-fg hover:text-accent transition-colors"
                  >
                    Details <ArrowUpRight size={13} />
                  </Link>
                  {build.live && build.live !== '#' && (
                    <a
                      href={build.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors"
                    >
                      <ExternalLink size={12} /> Live
                    </a>
                  )}
                  {build.github && (
                    <a
                      href={build.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors"
                    >
                      <SiGithub size={12} /> Source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Deep-dive case study sections matching Portfolio1 */}
      {featuredProjects.map((project, idx) => {
        const notesParagraphs = project.deepDiveNotes
          ? project.deepDiveNotes
              .split(/\n{2,}/)
              .map((p) => p.trim())
              .filter(Boolean)
          : [];

        const callout =
          project.deepDiveCallout ||
          (project.tags?.length > 0
            ? `Core stack: ${project.tags.join(', ')}. Built with a focus on reliability, maintainability, and responsive UX.`
            : '');

        return (
          <section
            key={`deep-dive-${project.id || idx}`}
            id={`build-${project.id}`}
            className="scroll-mt-24 border-t border-border pt-10 mb-16 last:mb-0"
          >
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">
              {String(idx + 1).padStart(2, '0')} · {project.title} ·{' '}
              {project.status || project.subtitle}
            </p>
            <h2 className="font-mono text-2xl font-bold tracking-tight mb-6 text-fg">
              {project.deepDiveHeadline || project.subtitle || project.title}
            </h2>

            <div className="space-y-5 text-sm text-muted leading-[1.8]">
              <p>{project.description}</p>

              {project.features?.length > 0 && (
                <div className="border border-dashed border-border bg-surface/40 p-5">
                  <h3 className="text-fg font-medium mb-3">
                    {project.deepDiveStepsTitle || 'The system, end to end'}
                  </h3>
                  <ol className="list-decimal pl-5 space-y-2">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ol>
                </div>
              )}

              {notesParagraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}

              {callout && (
                <p className="border-l-2 border-accent pl-4">{callout}</p>
              )}

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-block text-fg underline underline-offset-4 hover:text-accent transition-colors"
                >
                  Open full project breakdown ↗
                </Link>
                {project.live && project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-fg underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    View live deployment ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-fg underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    Read source on GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
