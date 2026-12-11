import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  FolderOpen,
  House,
  Lock,
  Moon,
  PenLine,
  Sun,
} from 'lucide-react';
import useTheme from '../../hooks/useTheme';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-8 h-8 flex items-center justify-center rounded-full text-muted hover:text-fg transition-colors shrink-0 cursor-pointer"
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}

const NAV_ITEMS = [
  { label: 'About', href: '/', icon: House },
  { label: 'Projects', href: '/projects', icon: FolderOpen },
  { label: 'Experience', href: '/experience', icon: Briefcase },
  { label: 'Blog', href: '/blog', icon: PenLine },
];

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const handleHashClick = (e, href) => {
    if (!href.startsWith('/#')) return;
    e.preventDefault();
    const sectionId = href.replace('/#', '');
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full sticky top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex items-center gap-1 rounded-full border border-border bg-surface/90 backdrop-blur px-1.5 py-1.5 font-mono text-[0.8rem] tracking-wide"
      >
        {NAV_ITEMS.map((item) => {
          const { label, href, icon: Icon } = item;
          const isHash = href.startsWith('/#');
          const active = isHash
            ? pathname === '/' && hash === href.slice(1)
            : href === '/'
              ? pathname === '/' && !hash
              : href === '/blog'
                ? pathname.startsWith('/blog') || pathname.startsWith('/writing')
                : pathname.startsWith(href);

          if (isHash) {
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleHashClick(e, href)}
                className={`flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2 transition-colors ${
                  active
                    ? 'text-fg bg-bg ring-1 ring-accent/60'
                    : 'text-muted hover:text-fg'
                }`}
              >
                <Icon size={13} strokeWidth={2} />
                <span className="hidden sm:inline">{label}</span>
              </a>
            );
          }

          return (
            <Link
              key={href}
              to={href}
              className={`flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2 transition-colors ${
                active
                  ? 'text-fg bg-bg ring-1 ring-accent/60'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <Icon size={13} strokeWidth={2} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}

        <span className="w-px h-5 bg-border mx-1" />

        <Link
          to="/admin/login"
          aria-label="Admin Login"
          title="Admin Login"
          className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-2 transition-colors ${
            pathname.startsWith('/admin')
              ? 'text-fg bg-bg ring-1 ring-accent/60'
              : 'text-muted hover:text-fg'
          }`}
        >
          <Lock size={13} strokeWidth={2} />
          <span className="hidden md:inline">Admin</span>
        </Link>

        <ThemeToggle />
      </nav>
    </div>
  );
}
