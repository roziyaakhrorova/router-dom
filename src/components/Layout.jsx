import { Outlet, Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { useAuth } from '../auth';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-midnight">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet-premium/15 blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '1.2s' }} />
        <div className="absolute bottom-0 left-0 h-64 w-full bg-linear-to-t from-obsidian to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-white/6 bg-obsidian/60 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="text-center sm:text-left">
                <p className="font-display text-sm font-bold text-white">
                  Tarjimon <span className="gradient-text">Pro</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  12 618 so'zli lug'at · Har qanday so'zni tarjima qiladi · 100% bepul
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
                <Link to="/" className="text-slate-400 transition hover:text-gold">Tarjimon</Link>
                <Link to="/lugat" className="text-slate-400 transition hover:text-gold">Lug'at</Link>
                <Link to="/oyinlar" className="text-slate-400 transition hover:text-gold">O'yinlar</Link>
                <Link to="/talaffuz" className="text-slate-400 transition hover:text-gold">Talaffuz</Link>
                {user && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="cursor-pointer text-red-300/90 transition hover:text-red-400"
                  >
                    Chiqish ({user.name.split(' ')[0]})
                  </button>
                )}
              </div>
            </div>
            <p className="mt-8 text-center text-[11px] text-slate-600">
              © 2026 Tarjimon Pro — React Router DOM va 12 618 so'zlik lug'at bilan qurilgan
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
