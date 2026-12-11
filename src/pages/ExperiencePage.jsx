import { Helmet } from 'react-helmet-async';
import { ArrowUpRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import SectionHeader from '../components/SectionHeader';

const TECH_COLORS = {
  React: '#61dafb',
  'React 19': '#61dafb',
  TypeScript: '#3178c6',
  'Node.js': '#5fa04e',
  Firebase: '#ffca28',
  Hono: '#ff6b35',
  'Tailwind CSS': '#06b6d4',
  SQL: '#336791',
  Linux: '#f59e0b',
  'Redux Toolkit': '#764abc',
  'TanStack Query': '#ef4444',
};

export default function ExperiencePage() {
  const { data } = useData();
  const roles = data?.experience || [];

  return (
    <div className="animate-in fade-in duration-700">
      <Helmet>
        <title>Experience | {data?.hero?.name || 'Vivek Kumar'}</title>
        <meta
          name="description"
          content="Full-stack engineering internships, production systems, and software ownership."
        />
      </Helmet>

      <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight mb-3 uppercase text-fg">
        EXPERIENCE
      </h1>
      <p className="text-muted mb-10">
        Production software, scalable frontends, and backend engineering across internships.
      </p>

      <SectionHeader label="Experience" index="03/04" />

      <div className="flex flex-col gap-5">
        {roles.map((item, idx) => (
          <div
            key={item.id || idx}
            className="relative pl-8 pb-14 border-l border-border last:pb-0"
          >
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-fg" />
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center font-mono text-sm font-bold text-fg shrink-0">
                  {item.company?.charAt(0) || 'E'}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-bold text-fg hover:text-accent transition-colors"
                      >
                        {item.company}
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="font-mono font-bold text-fg">
                        {item.company}
                      </span>
                    )}
                    {item.type && (
                      <span className="text-[0.65rem] font-mono uppercase tracking-widest text-muted border border-border rounded px-1.5 py-0.5">
                        {item.type}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted">{item.role}</div>
                </div>
              </div>
              <div className="sm:text-right text-xs font-mono text-dim shrink-0">
                <div>
                  {item.startDate} – {item.endDate}
                </div>
                <div>{item.location}</div>
              </div>
            </div>

            {item.description && (
              <p className="text-sm text-muted/90 leading-relaxed mb-4">
                {item.description}
              </p>
            )}

            <div className="font-mono text-xs uppercase tracking-widest text-dim mb-2">
              Selected Work
            </div>
            <ul className="flex flex-col gap-2 text-sm text-muted leading-relaxed mb-4">
              {(item.responsibilities || []).map((bullet, bIdx) => (
                <li key={bIdx} className="flex gap-3">
                  <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 shrink-0 rounded-full border border-dashed border-border font-mono text-[0.6rem] text-dim">
                    {bIdx + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {(item.technologies || []).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 border border-border rounded-md px-2 py-1 text-[0.7rem] leading-none text-fg/90 bg-surface"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: TECH_COLORS[tech] || 'var(--muted)' }}
                  />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
