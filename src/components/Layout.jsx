import { Outlet, Link } from 'react-router-dom';
import Navbar from './Navbar';

const footerLinks = [
  { to: '/about', label: 'Biz haqimizda' },
  { to: '/services', label: 'Xizmatlar' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/careers', label: 'Karyera' },
  { to: '/contact', label: 'Aloqa' },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-midnight">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet-premium/15 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-full bg-linear-to-t from-obsidian to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-white/6 bg-obsidian/60 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div>
                <p className="text-sm font-semibold text-white">Router Dom Premium Studio</p>
                <p className="mt-1 text-xs text-slate-500">
                  © 2026 — React Router DOM bilan qurilgan
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                {footerLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-slate-400 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
