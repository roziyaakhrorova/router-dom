import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { isMuted, setMuted, playClick } from '../services/sound';

const navLinks = [
  { to: '/', label: 'Tarjimon', end: true },
  { to: '/lugat', label: "Lug'at" },
  { to: '/oyinlar', label: "O'yinlar" },
  { to: '/talaffuz', label: 'Talaffuz' },
];

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [muted, setMutedState] = useState(isMuted());
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next) playClick();
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-gold to-violet-premium text-lg shadow-lg shadow-gold/20 transition-transform group-hover:scale-105">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#17120a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h7M9 3v2c0 4.5-1.5 8-5 9.5" />
              <path d="M5 19c6-2 11-6 13-14" />
              <path d="M9 5h11" />
              <path d="M13 9l5 7" />
            </svg>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-white">Tarjimon <span className="gradient-text">Pro</span></p>
            <p className="text-[11px] text-slate-500">Lug'at · 12 618 so'z</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleSound}
            className="icon-btn"
            title={muted ? 'Ovozni yoqish' : 'Ovozni o\'chirish'}
            aria-label={muted ? 'Ovozni yoqish' : 'Ovozni o\'chirish'}
          >
            {muted ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H2v6h4l5 4V5z" />
                <path d="m22 9-6 6" />
                <path d="m16 9 6 6" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

          {user && (
            <>
              <div className="flex items-center gap-2.5 rounded-full border border-white/8 bg-white/4 py-1 pl-1 pr-3.5">
                <span className="avatar h-8 w-8 text-[13px]" style={{ background: user.color }}>
                  {initials(user.name)}
                </span>
                <div className="leading-tight">
                  <p className="text-[13px] font-semibold text-white">{user.name}</p>
                  <p className="text-[10.5px] text-slate-500">{user.role}</p>
                </div>
              </div>
              <button type="button" onClick={handleLogout} className="btn btn-danger !px-4 !py-2 !text-[13px]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <path d="m16 17 5-5-5-5" />
                  <path d="M21 12H9" />
                </svg>
                Chiqish
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 md:hidden"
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
        <div className="border-t border-white/6 bg-graphite px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/6 pt-4">
            <button type="button" className="icon-btn" onClick={toggleSound} title={muted ? 'Ovozni yoqish' : 'Ovozni o\'chirish'}>
              {muted ? '🔇 Ovoz o\'chiq' : '🔊 Ovoz yoqilgan'}
            </button>
            {user && (
              <button type="button" onClick={handleLogout} className="btn btn-danger !px-4 !py-2 !text-[13px]">
                Chiqish
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
