import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { login, register } from '../api/auth.api';
import type { RegisterPending } from '../api/auth.api';
import {
  Navigate,
  useNavigate,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import { AuthSiteHeader } from '../components/SiteHeader';

type Mode = 'login' | 'register';

export default function Login() {
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<Mode>('login');
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname ?? '/brands';

  useEffect(() => {
    setMode(searchParams.get('mode') === 'register' ? 'register' : 'login');
  }, [searchParams]);

  if (localStorage.getItem('token')) {
    return <Navigate to="/brands" replace />;
  }

  const handleSubmit = async () => {
    setError(null);
    setInfoMessage(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Enter email and password.');
      return;
    }

    setPending(true);
    try {
      const fn = mode === 'login' ? login : register;
      const res = await fn({ email: trimmedEmail, password });

      const data = res.data as { access_token?: string } | RegisterPending;
      if ('pendingApproval' in data && data.pendingApproval) {
        setInfoMessage(
          data.message ??
            'Your account needs approval before you can sign in.',
        );
        return;
      }

      const access_token = data && 'access_token' in data ? data.access_token : undefined;
      if (!access_token || typeof access_token !== 'string') {
        setError('Server response missing access_token.');
        return;
      }
      localStorage.setItem('token', access_token);
      navigate(from, { replace: true });
    } catch (e) {
      const err = e as AxiosError<{ message?: string | string[] }>;
      const bodyMsg = err.response?.data?.message;
      const msgFromServer =
        typeof bodyMsg === 'string'
          ? bodyMsg
          : Array.isArray(bodyMsg)
            ? bodyMsg.join(' ')
            : null;
      if (mode === 'login' && err.response?.status === 403) {
        setError(
          msgFromServer ??
            'Your account has not been approved yet. Ask the owner to approve your email in Postgres, or add your email to APPROVED_EMAILS on the server.',
        );
        return;
      }
      setError(
        mode === 'login'
          ? 'Login failed. Check email/password or try registering.'
          : 'Registration failed. This email may already be in use.'
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <AuthSiteHeader />

      <div className="relative overflow-hidden px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_70%_0%,rgba(34,211,238,0.12),transparent)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left: story panel (desktop) */}
          <div className="hidden lg:block">
            <div className="rounded-3xl border border-white/[0.1] bg-gradient-to-br from-slate-900/90 via-slate-900/50 to-emerald-950/30 p-10 shadow-2xl shadow-black/40 ring-1 ring-white/[0.06]">
              <p className="text-sm font-medium uppercase tracking-wider text-emerald-400/90">
                Welcome
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
                {mode === 'login'
                  ? 'Sign in to your workspace'
                  : 'Create your Apna Traker account'}
              </h1>
              <p className="mt-4 leading-relaxed text-slate-400">
                Manage brands and products with clear margins and quick edits—
                built for day-to-day trading, not enterprise complexity.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-400">
                <li className="flex gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"
                    aria-hidden
                  >
                    ✓
                  </span>
                  Secure JWT login—your session stays in this browser.
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"
                    aria-hidden
                  >
                    ✓
                  </span>
                  Same account works for login and register—pick the tab you need.
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"
                    aria-hidden
                  >
                    ✓
                  </span>
                  After signing in, jump straight to your brands dashboard.
                </li>
              </ul>
            </div>
          </div>

          {/* Right: form card */}
          <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="rounded-3xl border border-white/[0.1] bg-slate-900/70 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl ring-1 ring-white/[0.06] sm:p-10">
              <div className="lg:hidden">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  {mode === 'login' ? 'Log in' : 'Register'}
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  Apna Traker — brands, products, margins in one place.
                </p>
              </div>

              <div
                className="mt-6 flex rounded-xl bg-slate-950/80 p-1 ring-1 ring-white/10"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition ${
                    mode === 'login'
                      ? 'bg-gradient-to-r from-emerald-500/90 to-teal-600/90 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  onClick={() => {
                    setMode('login');
                    setError(null);
                    setInfoMessage(null);
                  }}
                >
                  Log in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition ${
                    mode === 'register'
                      ? 'bg-gradient-to-r from-emerald-500/90 to-teal-600/90 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  onClick={() => {
                    setMode('register');
                    setError(null);
                    setInfoMessage(null);
                  }}
                >
                  Register
                </button>
              </div>

              {infoMessage && (
                <p
                  className="mt-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200"
                  role="status"
                >
                  {infoMessage}
                </p>
              )}

              {error && (
                <p
                  className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600 outline-none ring-emerald-500/0 transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="auth-password"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    autoComplete={
                      mode === 'login' ? 'current-password' : 'new-password'
                    }
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={pending}
                onClick={() => void handleSubmit()}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 py-3.5 text-base font-semibold text-slate-900 shadow-lg shadow-emerald-500/20 transition hover:brightness-105 disabled:opacity-50"
              >
                {pending
                  ? 'Please wait…'
                  : mode === 'login'
                    ? 'Sign in'
                    : 'Create account'}
              </button>

              <p className="mt-6 text-center text-sm text-slate-500">
                {mode === 'login' ? (
                  <>
                    New here?{' '}
                    <button
                      type="button"
                      className="font-medium text-emerald-400 hover:text-emerald-300"
                      onClick={() => {
                        setMode('register');
                        setError(null);
                        setInfoMessage(null);
                      }}
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      className="font-medium text-emerald-400 hover:text-emerald-300"
                      onClick={() => {
                        setMode('login');
                        setError(null);
                        setInfoMessage(null);
                      }}
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
