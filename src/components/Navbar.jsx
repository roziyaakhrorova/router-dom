import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import LocationIndicator from './LocationIndicator';

const navLinks = [
  { to: '/', label: 'Bosh sahifa', end: true },
  { to: '/about', label: 'Biz haqimizda' },
  { to: '/services', label: 'Xizmatlar' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/careers', label: 'Karyera' },
  { to: '/contact', label: 'Aloqa' },
];

const navLinkClass = ({ isActive }) =>
  [
    'relative px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg',
    isActive
      ? 'text-gold-light bg-gold/10 shadow-[inset_0_0_0_1px_rgba(212,175,55,0.25)]'
      : 'text-slate-400 hover:text-white hover:bg-white/5',
  ].join(' ');

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-gold to-violet-premium text-sm font-bold text-midnight shadow-lg shadow-gold/20 transition-transform group-hover:scale-105">
            RD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Router Dom</p>
            <p className="text-[11px] text-slate-500">Premium Studio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LocationIndicator />
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-5 py-2.5 text-sm font-semibold text-midnight transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-gold/25"
          >
            Boshlash
          </button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Menyuni ochish"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/6 bg-graphite px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={navLinkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4">
            <LocationIndicator />
          </div>
        </div>
      )}
    </header>
  );
}
