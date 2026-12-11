import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PenLine,
  Settings,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useTheme from '../../hooks/useTheme';

const MENU_ITEMS = [
  { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'General Settings', path: '/admin/general', icon: Settings },
  { name: 'Hero & Bio', path: '/admin/hero', icon: Sparkles },
  { name: 'Experience', path: '/admin/experience', icon: Briefcase },
  { name: 'Projects', path: '/admin/projects', icon: FolderOpen },
  { name: 'Skills & Tools', path: '/admin/skills', icon: Wrench },
  { name: 'Education & Certs', path: '/admin/education', icon: GraduationCap },
  { name: 'Blog Posts', path: '/admin/blog', icon: PenLine },
];

function AdminLayout() {
  const { currentUser, isGuest, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  async function handleLogout() {
    try {
      await logout();
      navigate('/admin/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  }

  return (
    <div className="min-h-screen flex bg-bg text-fg font-sans selection:bg-fg selection:text-bg">
      {/* Sidebar */}
      <aside
        className={`w-64 fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out border-r border-dashed border-border bg-surface/95 backdrop-blur-md ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 pb-4 flex items-start justify-between">
            <div>
              <div className="font-mono text-[0.65rem] uppercase tracking-widest text-accent mb-1">
                {'// CMS v01'}
              </div>
              <h2 className="font-mono text-lg font-bold tracking-tight text-fg uppercase">
                Portfolio Admin
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-1 text-muted hover:text-fg"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <div className="border-b border-dashed border-border mx-4" />

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors text-sm font-mono ${
                      isActive
                        ? 'bg-bg text-fg ring-1 ring-accent/60'
                        : 'text-muted hover:text-fg hover:bg-bg/50'
                    }`
                  }
                >
                  <Icon size={15} strokeWidth={2} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="p-3 border-t border-dashed border-border space-y-1">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-mono text-muted hover:text-fg hover:bg-bg/50 transition-colors cursor-pointer"
            >
              <ExternalLink size={15} />
              <span>View Portfolio</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-mono text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 flex flex-col min-h-screen w-full max-w-full overflow-x-hidden">
        <header className="h-14 flex items-center justify-between px-5 sm:px-6 border-b border-border bg-bg/90 backdrop-blur-md sticky top-0 z-40">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg text-muted hover:text-fg hover:bg-surface transition-colors"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-3 ml-auto">
            {isGuest && (
              <span className="px-2.5 py-1 rounded border border-dashed border-accent/50 bg-accent/10 font-mono text-[0.65rem] uppercase tracking-widest text-accent">
                Guest Mode
              </span>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center text-muted hover:text-fg transition-colors cursor-pointer"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <div className="px-3 py-1.5 rounded-lg font-mono text-xs border border-border bg-surface text-muted truncate max-w-[150px] sm:max-w-xs">
              {currentUser?.email}
            </div>
          </div>
        </header>

        <div className="flex-1 p-5 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default AdminLayout;
