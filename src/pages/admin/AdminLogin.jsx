import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useTheme from '../../hooks/useTheme';
import Starfield from '../../components/Starfield';
import CornerDots from '../../components/CornerDots';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);
      await login(email.trim(), password);
      navigate('/admin/dashboard');
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setError('Invalid email or password for this Firebase project.');
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait a bit and try again.');
      } else {
        setError('Failed to log in. Please check your credentials.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-bg text-fg font-sans">
      <Starfield />

      {/* Corner architectural frame */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute w-3 h-3 border-accent/60 top-3 left-3 border-t border-l" />
        <span className="absolute w-3 h-3 border-accent/60 top-3 right-3 border-t border-r" />
        <span className="absolute w-3 h-3 border-accent/60 bottom-3 left-3 border-b border-l" />
        <span className="absolute w-3 h-3 border-accent/60 bottom-3 right-3 border-b border-r" />
        <span className="absolute top-3 left-7 font-mono text-[0.6rem] tracking-widest text-dim hidden sm:block">
          AUTH
        </span>
        <span className="absolute bottom-3 right-7 font-mono text-[0.6rem] tracking-widest text-dim hidden sm:block">
          EOF
        </span>
      </div>

      {/* Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="fixed top-5 right-6 z-20 w-9 h-9 rounded-full border border-border bg-surface/90 backdrop-blur flex items-center justify-center text-muted hover:text-fg transition-colors cursor-pointer"
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      <div className="w-full max-w-md relative z-10 animate-in fade-in duration-700">
        <div className="relative border border-dashed border-border bg-bg/90 backdrop-blur-md p-7 sm:p-8">
          <CornerDots />

          <div className="mb-8">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-accent mb-4">
              <span>{'// ADMIN ACCESS'}</span>
              <Lock size={14} />
            </div>
            <h1 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-fg uppercase mb-1.5">
              Welcome back
            </h1>
            <p className="text-sm text-muted">
              Sign in to manage portfolio content and Firebase data.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-sans flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-border bg-surface text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg text-sm font-medium bg-fg text-bg hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3 text-center">
            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px bg-border" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-dim">
                or
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <button
              type="button"
              onClick={() => {
                loginAsGuest();
                navigate('/admin/dashboard');
              }}
              className="w-full py-2.5 rounded-lg text-sm font-medium border border-border bg-surface text-fg hover:border-dim transition-colors cursor-pointer"
            >
              Explore as Guest
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-2 inline-flex items-center gap-1.5 justify-center font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors cursor-pointer"
            >
              <ArrowLeft size={13} />
              Back to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
