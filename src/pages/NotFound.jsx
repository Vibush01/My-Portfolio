import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="animate-in fade-in duration-700 py-16">
      <Helmet>
        <title>404 | Page Not Found</title>
      </Helmet>

      <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
        {'// 404 — NOT FOUND'}
      </div>
      <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-fg mb-4 uppercase">
        Route does not exist.
      </h1>
      <p className="text-muted text-sm sm:text-base max-w-md mb-8 leading-relaxed">
        The page you&apos;re looking for may have moved or never existed.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-lg bg-fg text-bg px-4 py-2.5 text-sm font-medium hover:opacity-85 transition-opacity"
      >
        Back to home <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}
