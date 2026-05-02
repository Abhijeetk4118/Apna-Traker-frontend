import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
    isActive
      ? 'bg-gray-900 text-white shadow-md shadow-gray-900/15'
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
  }`;

/** Airbnb-style header menu: rounded-full pill + account dropdown */
function AccountMenu({ onLogout }: { onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const triggerLogout = () => {
    setOpen(false);
    onLogout();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-full border border-gray-300 bg-white py-1 pl-3 pr-1 shadow-sm transition hover:shadow-md active:scale-[0.98]"
      >
        <span className="sr-only">Account menu</span>
        <svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="text-gray-700"
          aria-hidden
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-xs font-bold text-white shadow-inner ring-2 ring-white">
          AT
        </span>
      </button>

      {open ? (
        <div
          className="absolute right-0 top-[calc(100%+10px)] z-50 min-w-[220px] overflow-hidden rounded-2xl border border-gray-100 bg-white py-2 shadow-xl shadow-gray-900/10 ring-1 ring-black/5"
          role="menu"
        >
          <button
            type="button"
            role="menuitem"
            onClick={triggerLogout}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-gray-800 transition hover:bg-gray-50"
          >
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="text-gray-500"
              aria-hidden
            >
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default function AppLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-6 lg:gap-10">
            <NavLink
              to="/home"
              className="flex shrink-0 items-center gap-2 rounded-xl py-1 font-semibold tracking-tight text-gray-900 transition hover:opacity-90"
              title="App home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-lg shadow-lg shadow-emerald-600/25">
                📦
              </span>
              <span className="hidden text-[17px] sm:inline">
                Apna <span className="text-emerald-600">Traker</span>
              </span>
            </NavLink>

            <div className="hidden h-8 w-px bg-gray-200 sm:block" aria-hidden />

            <nav
              className="flex items-center gap-1 sm:gap-2"
              aria-label="App sections"
            >
              <NavLink to="/home" className={navClass}>
                Home
              </NavLink>
              <NavLink to="/brands" className={navClass}>
                Brands
              </NavLink>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden text-xs font-medium uppercase tracking-wider text-gray-400 lg:inline">
              {pathname.startsWith('/brand') ? 'Products' : pathname === '/home' ? 'Guide' : 'Workspace'}
            </span>
            <AccountMenu onLogout={logout} />
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
}
