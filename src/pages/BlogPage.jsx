import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useData } from '../context/DataContext';
import SectionHeader from '../components/SectionHeader';

export default function BlogPage() {
  const { data } = useData();
  const blogPosts = data?.blog || [];

  return (
    <div className="animate-in fade-in duration-700">
      <Helmet>
        <title>Writing | {data?.hero?.name || 'Vivek Kumar'}</title>
        <meta
          name="description"
          content="Articles about full-stack engineering, React, backend APIs, and web security."
        />
      </Helmet>

      <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight mb-3 uppercase text-fg">
        WRITING
      </h1>
      <p className="text-muted mb-10">
        Notes on building scalable React apps, backend architecture, and engineering fundamentals.
      </p>

      <SectionHeader label="Writing" index="04/05" />

      <div className="flex flex-col mb-12">
        {blogPosts.map((post) => (
          <Link
            key={post.id || post.slug}
            to={`/blog/${post.slug}`}
            className="group py-6 border-b border-border hover:bg-surface/40 transition-colors px-2 rounded-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted mb-3">
              <div className="flex items-center gap-3">
                <time>{post.date}</time>
                {post.category && (
                  <span className="text-accent uppercase tracking-wider">
                    {post.category}
                  </span>
                )}
              </div>
              <span className="uppercase">{post.readTime}</span>
            </div>
            <h2 className="text-lg text-fg font-medium leading-relaxed group-hover:text-accent transition-colors">
              {post.title}
            </h2>
            <p className="text-muted text-sm leading-relaxed mt-2">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
