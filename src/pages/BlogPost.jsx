import { Link, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { useData } from '../context/DataContext';

const mdxComponents = {
  h1: () => null,
  h2: (props) => (
    <h2
      className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg mt-12 mb-4 pb-2 border-b border-border"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="font-mono text-lg sm:text-xl font-bold tracking-tight text-fg mt-8 mb-3"
      {...props}
    />
  ),
  h4: (props) => (
    <h4 className="font-mono text-base font-bold text-fg mt-6 mb-2" {...props} />
  ),
  p: (props) => (
    <p
      className="mb-5 text-[0.98rem] leading-[1.8] text-muted"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="list-disc pl-6 mb-6 space-y-2 text-[0.98rem] leading-relaxed text-muted"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="list-decimal pl-6 mb-6 space-y-2 text-[0.98rem] leading-relaxed text-muted"
      {...props}
    />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  code: (props) => {
    if (!props.className) {
      return (
        <code
          className="px-1.5 py-0.5 rounded text-[0.85em] font-mono bg-surface border border-border text-accent"
          {...props}
        />
      );
    }
    return <code className="text-xs sm:text-sm font-mono text-fg" {...props} />;
  },
  pre: (props) => (
    <pre
      className="p-4 sm:p-5 rounded-lg overflow-x-auto mb-6 text-xs sm:text-sm font-mono leading-relaxed bg-surface border border-border text-fg"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="border-l-2 border-accent pl-4 py-1 italic mb-6 text-muted"
      {...props}
    />
  ),
  a: (props) => (
    <a
      className="text-fg underline underline-offset-4 hover:text-accent transition-colors"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  img: (props) => (
    <figure className="mb-8">
      <img className="w-full rounded-lg border border-border" loading="lazy" {...props} />
      {props.alt && (
        <figcaption className="text-center font-mono text-xs text-dim mt-2">
          {props.alt}
        </figcaption>
      )}
    </figure>
  ),
  table: (props) => (
    <div className="overflow-x-auto mb-8 border border-border rounded-lg">
      <table className="w-full border-collapse min-w-full" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-surface" {...props} />,
  tbody: (props) => <tbody {...props} />,
  tr: (props) => <tr className="border-b border-border" {...props} />,
  th: (props) => (
    <th className="p-3 text-left font-mono text-xs uppercase tracking-wider text-fg" {...props} />
  ),
  td: (props) => <td className="p-3 text-sm text-muted" {...props} />,
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  em: (props) => <em className="text-fg/80" {...props} />,
  hr: () => <hr className="my-10 border-border" />,
};

const blogModules = import.meta.glob('../content/blog/*.mdx');

const lazyBlogPosts = {};
for (const path in blogModules) {
  lazyBlogPosts[path] = lazy(blogModules[path]);
}

function renderInlineMarkdown(text) {
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded text-[0.85em] font-mono bg-surface border border-border text-accent"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-fg">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg underline underline-offset-4 hover:text-accent transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

function renderCustomContent(content) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return blocks.map((block, index) => {
    if (block.startsWith('## ')) {
      return (
        <h2
          key={index}
          className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-fg mt-10 mb-4 pb-2 border-b border-border"
        >
          {block.replace(/^##\s+/, '')}
        </h2>
      );
    }
    if (block.startsWith('### ')) {
      return (
        <h3
          key={index}
          className="font-mono text-lg font-bold tracking-tight text-fg mt-8 mb-3"
        >
          {block.replace(/^###\s+/, '')}
        </h3>
      );
    }
    if (block.startsWith('```')) {
      const cleaned = block.replace(/^```[^\n]*\n?/, '').replace(/```$/, '');
      return (
        <pre
          key={index}
          className="p-4 sm:p-5 rounded-lg overflow-x-auto mb-6 text-xs sm:text-sm font-mono leading-relaxed bg-surface border border-border text-fg"
        >
          <code>{cleaned}</code>
        </pre>
      );
    }
    if (block.startsWith('> ')) {
      const quoteText = block
        .split('\n')
        .map((line) => line.replace(/^>\s?/, ''))
        .join(' ');
      return (
        <blockquote
          key={index}
          className="border-l-2 border-accent pl-4 py-1 italic mb-6 text-muted"
        >
          {renderInlineMarkdown(quoteText)}
        </blockquote>
      );
    }

    const lines = block.split('\n');
    if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
      return (
        <ul
          key={index}
          className="list-disc pl-6 mb-6 space-y-2 text-[0.98rem] leading-relaxed text-muted"
        >
          {lines.map((l, i) => (
            <li key={i}>{renderInlineMarkdown(l.trim().replace(/^[-*]\s+/, ''))}</li>
          ))}
        </ul>
      );
    }
    if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
      return (
        <ol
          key={index}
          className="list-decimal pl-6 mb-6 space-y-2 text-[0.98rem] leading-relaxed text-muted"
        >
          {lines.map((l, i) => (
            <li key={i}>{renderInlineMarkdown(l.trim().replace(/^\d+\.\s+/, ''))}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={index} className="mb-5 text-[0.98rem] leading-[1.8] text-muted">
        {renderInlineMarkdown(block)}
      </p>
    );
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const { data } = useData();

  const allBlogPosts = data?.blog || [];
  const post = allBlogPosts.find((p) => p.slug === slug);
  const ownerName = data?.hero?.name || 'Vivek Kumar';
  const contactEmail =
    data?.general?.contactEmail || data?.hero?.email || 'vibush01@gmail.com';

  const relatedPosts = post
    ? allBlogPosts
        .filter((p) => p.slug !== post.slug)
        .map((p) => ({
          ...p,
          relevance: p.category === post.category ? 2 : 0,
        }))
        .sort((a, b) => b.relevance - a.relevance)
        .slice(0, 2)
    : [];

  const modulePath = `../content/blog/${slug}.mdx`;
  const MDXContent = lazyBlogPosts[modulePath] || null;

  if (!post) {
    return (
      <div className="animate-in fade-in duration-700 py-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-muted hover:text-fg mb-10 transition-colors uppercase tracking-widest text-xs"
        >
          ← BACK TO WRITING
        </Link>
        <h1 className="font-mono text-3xl font-bold mb-3 text-fg">
          Post not found
        </h1>
        <p className="text-muted text-sm mb-6">
          The article you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/blog"
          className="inline-flex bg-fg text-bg px-4 py-2.5 text-sm font-medium rounded-lg hover:opacity-85 transition-opacity"
        >
          Back to writing
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full animate-in fade-in duration-700">
      <Helmet>
        <title>
          {post.title} | {ownerName}
        </title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <Link
        to="/blog"
        className="inline-flex items-center gap-2 font-mono text-muted hover:text-fg mb-12 transition-colors uppercase tracking-widest text-xs"
      >
        ← BACK TO WRITING
      </Link>

      <article className="max-w-none">
        <header className="mb-12">
          <div className="flex flex-wrap gap-8 mb-6 font-mono">
            <time className="text-xs text-muted">{post.date}</time>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm uppercase">
              <span className="text-dim font-light">READ</span>
              <span className="text-border">{'//'}</span>
              <span className="text-fg font-medium">{post.readTime}</span>
            </div>
          </div>

          <h1 className="font-mono text-3xl md:text-5xl font-bold mb-6 text-fg tracking-tight leading-tight max-w-[800px]">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-8 mb-12 font-mono">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm uppercase">
              <span className="text-dim font-light">AUTHOR</span>
              <span className="text-border">{'//'}</span>
              <span className="text-fg font-medium">{ownerName}</span>
            </div>
            {post.category && (
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm uppercase">
                <span className="text-dim font-light">TOPIC</span>
                <span className="text-border">{'//'}</span>
                <span className="text-fg font-medium">{post.category}</span>
              </div>
            )}
          </div>

          <div className="w-full h-px bg-border mb-12" />
        </header>

        <div className="blog-content font-sans max-w-[680px]">
          {post.content ? (
            renderCustomContent(post.content)
          ) : MDXContent ? (
            <MDXProvider components={mdxComponents}>
              <Suspense
                fallback={
                  <div className="animate-pulse space-y-4">
                    <div className="h-4 rounded w-3/4 bg-surface" />
                    <div className="h-4 rounded w-full bg-surface" />
                    <div className="h-4 rounded w-5/6 bg-surface" />
                  </div>
                }
              >
                <MDXContent />
              </Suspense>
            </MDXProvider>
          ) : (
            <p className="text-muted text-sm">Content coming soon...</p>
          )}
        </div>
      </article>

      <div className="mt-20 pt-10 border-t border-border">
        <div className="border border-border rounded-xl bg-surface/40 p-6 sm:p-8 mb-12">
          <h2 className="font-mono text-xl font-bold tracking-tight mb-2 text-fg">
            Continue the conversation
          </h2>
          <p className="text-muted text-sm mb-5">
            Building something in React, TypeScript, or backend engineering? I&apos;d like to hear about it.
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex bg-fg text-bg px-4 py-2.5 text-sm font-medium rounded-lg hover:opacity-85 transition-opacity"
          >
            Email me
          </a>
        </div>

        {relatedPosts.length > 0 && (
          <div className="mb-10">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              More articles
            </h2>
            <div className="flex flex-col">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id || rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group py-4 border-b border-border hover:bg-surface/40 transition-colors px-2 rounded-lg"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-muted mb-1">
                    <span>{rel.date}</span>
                    <span>{rel.readTime}</span>
                  </div>
                  <div className="text-sm font-medium text-fg group-hover:text-accent transition-colors">
                    {rel.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-muted hover:text-fg transition-colors uppercase tracking-widest text-xs"
        >
          ← BACK TO WRITING
        </Link>
      </div>
    </div>
  );
}
