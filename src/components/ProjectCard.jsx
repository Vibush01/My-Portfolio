import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group flex flex-col min-w-0 h-full border border-border bg-surface p-5 hover:border-accent transition-colors"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted mb-3">
        <span className="truncate">{project.subtitle}</span>
        {project.featured && (
          <span className="text-[0.65rem] uppercase tracking-wider text-accent shrink-0">
            Featured
          </span>
        )}
      </div>
      <h3 className="font-mono text-lg font-bold tracking-tight text-fg group-hover:text-accent transition-colors mb-2">
        {project.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed line-clamp-2 flex-1 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-dim mb-4">
        {(project.tags || []).slice(0, 4).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <span className="inline-flex items-center gap-1 text-xs text-fg group-hover:text-accent pt-3 border-t border-border">
        Explore build <ArrowUpRight size={13} />
      </span>
    </Link>
  );
}
