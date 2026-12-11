import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function Experience() {
  const { data } = useData();
  const experience = data?.experience || [];

  return (
    <section id="experience" className="mb-16">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-fg">
          Things I&apos;ve worked on
        </h2>
        <Link
          to="/projects"
          className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors shrink-0"
        >
          All builds →
        </Link>
      </div>

      <ul className="flex flex-col gap-6 text-[0.95rem] leading-[1.8] text-muted">
        {experience.map((exp, idx) => (
          <li key={exp.id || idx} className="flex gap-3">
            <span className="mt-1 inline-flex items-center justify-center w-4 h-4 shrink-0 rounded-full border border-dashed border-border font-mono text-[0.6rem] text-dim">
              {idx + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-fg font-medium">
                  {exp.company} · {exp.role}
                </h3>
                <span className="font-mono text-xs text-dim">
                  {exp.startDate} – {exp.endDate}
                </span>
              </div>
              <p className="mt-1">{exp.description}</p>
              {exp.responsibilities?.[0] && (
                <p className="text-sm text-muted/90 mt-1.5">
                  {exp.responsibilities[0]}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 mt-2">
                {exp.companyUrl && (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-fg text-sm underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    Visit {exp.company} <ArrowUpRight size={13} />
                  </a>
                )}
                {exp.technologies?.length > 0 && (
                  <span className="font-mono text-xs text-dim">
                    {exp.technologies.slice(0, 4).join(' · ')}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
