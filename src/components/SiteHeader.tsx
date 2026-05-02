import { Link } from 'react-router-dom';

function useToken() {
  return typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
}

/** Public home: logo, anchors, Log in + Get started in header. */
export function MarketingSiteHeader() {
  const token = useToken();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to={token ? '/home' : '/'}
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-white"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 text-base shadow-lg shadow-emerald-500/20 transition group-hover:shadow-emerald-400/30"
            aria-hidden
          >
            📦
          </span>
          <span className="text-lg">
            Apna <span className="text-emerald-400">Traker</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex"
          aria-label="Page sections"
        >
          <a
            href="#features"
            className="transition hover:text-white"
          >
            Features
          </a>
          <a href="#pricing" className="transition hover:text-white">
            Pricing & access
          </a>
          <a
            href="#how-it-works"
            className="transition hover:text-white"
          >
            How it works
          </a>
          <a
            href="#why-us"
            className="transition hover:text-white"
          >
            Why us
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {token ? (
            <>
              <Link
                to="/home"
                className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10 sm:inline-flex"
              >
                App home
              </Link>
              <Link
                to="/brands"
                className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10 sm:inline-flex"
              >
                My brands
              </Link>
            </>
          ) : null}
          <Link
            to="/login"
            className="rounded-full border border-white/20 px-3 py-2 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/5 sm:px-4"
          >
            Log in
          </Link>
          <Link
            to="/login?mode=register"
            className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-3 py-2 text-sm font-semibold text-slate-900 shadow-md shadow-emerald-500/25 transition hover:brightness-105 sm:px-4"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

/** Slim header on auth page: home link + optional back. */
export function AuthSiteHeader() {
  return (
    <header className="border-b border-white/[0.08] bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
        >
          <span aria-hidden>←</span> Back to home
        </Link>
        <div
          className="flex items-center gap-2 font-semibold text-white"
          aria-label="Apna Traker"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 text-sm">
            📦
          </span>
          Apna Traker
        </div>
      </div>
    </header>
  );
}
