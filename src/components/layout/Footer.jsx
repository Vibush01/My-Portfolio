import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';

export default function Footer() {
  const [now, setNow] = useState(() => new Date());
  const { data } = useData();

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const ownerName = (data?.hero?.name || 'Vivek Kumar').toUpperCase();
  const location = data?.general?.location || 'India';

  return (
    <footer className="w-full mt-10 border-t border-border">
      <div className="max-w-[860px] mx-auto px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-dim font-mono">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            {now.toLocaleDateString(undefined, {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}{' '}
            ·{' '}
            {now.toLocaleTimeString(undefined, {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </span>
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>
            © {new Date().getFullYear()} {ownerName}. All rights reserved.
          </span>
          <Link
            to="/admin/login"
            className="text-dim hover:text-accent transition-colors"
          >
            [admin]
          </Link>
        </div>
      </div>
    </footer>
  );
}
