import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function Blog() {
  const { data } = useData();
  const posts = data?.blog || [];
  const featured = posts.filter((p) => p.featured);
  const visiblePosts = (featured.length > 0 ? featured : posts).slice(0, 3);

  if (visiblePosts.length === 0) return null;

  return (
    <section id="blog" className="mb-16 border-t border-border pt-7">
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg">
          Writing
        </h2>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors"
        >
          All articles ({posts.length}) <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="flex flex-col">
        {visiblePosts.map((post) => (
          <Link
            key={post.id || post.slug}
            to={`/blog/${post.slug}`}
            className="group py-5 border-b border-border hover:bg-surface/40 transition-colors px-2 rounded-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted mb-2">
              <span>{post.date}</span>
              <span className="uppercase">{post.readTime}</span>
            </div>
            <h3 className="text-base sm:text-lg text-fg font-medium leading-relaxed group-hover:text-accent transition-colors">
              {post.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mt-1.5">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
