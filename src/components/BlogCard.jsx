import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block py-5 px-4 border border-border bg-surface/40 hover:border-accent transition-colors rounded-lg h-full"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted mb-2">
        <span>{post.date}</span>
        <span className="uppercase">{post.readTime}</span>
      </div>
      <h3 className="text-base font-medium text-fg group-hover:text-accent transition-colors line-clamp-2 mb-2">
        {post.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed line-clamp-2">
        {post.excerpt}
      </p>
    </Link>
  );
}
