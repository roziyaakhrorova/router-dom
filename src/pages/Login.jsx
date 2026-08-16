import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, DEMO_USERS } from '../auth';

const GOOGLE_ACCOUNTS = [
  { name: 'Aziz Karimov', email: 'aziz.karimov@gmail.com', color: 'linear-gradient(135deg,#4285f4,#34a853)' },
  { name: 'Malika Rahimova', email: 'malika.rahimova@gmail.com', color: 'linear-gradient(135deg,#ea4335,#fbbc05)' },
  { name: 'Jasur Toshpulatov', email: 'jasur.t@gmail.com', color: 'linear-gradient(135deg,#34a853,#4285f4)' },
];

const GOOGLE_LOGO = (
  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('pick'); // 'pick' | 'other'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const doLogin = (profile) => {
    login(profile);
    navigate('/');
  };

  const handleCustom = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Email manzili noto\u2019g\u2019ri kiritildi');
      return;
    }
    const derivedName = name.trim() || cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
    doLogin({
      name: derivedName,
      email: cleanEmail,
      role: 'Google foydalanuvchisi',
      color: 'linear-gradient(135deg,#4285f4,#34a853)',
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-midnight px-4 py-10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet-premium/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md animate-fade-up">
        {/* Brand */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-gold to-violet-premium shadow-lg shadow-gold/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#17120a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h7M9 3v2c0 4.5-1.5 8-5 9.5" />
              <path d="M5 19c6-2 11-6 13-14" />
              <path d="M9 5h11" />
              <path d="M13 9l5 7" />
            </svg>
          </div>
          <p className="font-display text-lg font-bold text-white">
            Tarjimon <span className="gradient-text">Pro</span>
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-7 sm:p-8">
          {mode === 'pick' ? (
            <>
              <div className="text-center">
                <h1 className="font-display text-xl font-bold text-white">Google hisobiga kirish</h1>
                <p className="mt-1.5 text-sm text-slate-400">
                  Davom etish uchun akkauntni tanlang
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {GOOGLE_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => doLogin({ ...acc, role: 'Google foydalanuvchisi' })}
                    className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-white/8 bg-white/3 p-3.5 text-left transition-all hover:border-gold/35 hover:bg-white/6"
                  >
                    <span className="avatar h-10 w-10 shrink-0 text-sm" style={{ background: acc.color }}>
                      {initials(acc.name)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-white">{acc.name}</span>
                      <span className="block truncate text-xs text-slate-500">{acc.email}</span>
                    </span>
                    <svg className="shrink-0 text-slate-600 transition group-hover:text-gold" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => { setMode('other'); setError(''); }}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-white/8 bg-white/3 px-3.5 py-3 text-sm font-semibold text-slate-300 transition hover:border-gold/35 hover:text-white"
              >
                {GOOGLE_LOGO}
                Boshqa akkauntdan foydalanish
              </button>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/8" />
                <span className="text-xs text-slate-500">yoki demo rejim</span>
                <span className="h-px flex-1 bg-white/8" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {DEMO_USERS.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => doLogin({ ...d, provider: 'demo' })}
                    className="flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border border-white/8 bg-white/3 px-2 py-3 text-center transition hover:border-gold/35"
                  >
                    <span className="avatar h-8 w-8 text-xs" style={{ background: d.color }}>
                      {initials(d.name)}
                    </span>
                    <span className="text-[11px] font-semibold text-white">{d.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              <p className="mt-5 text-center text-[11px] leading-relaxed text-slate-600">
                Demo rejim ma'lumotlari faqat brauzeringizda saqlanadi. Real Google
                akkauntiga ulash uchun OAuth Client ID kerak bo'ladi.
              </p>
            </>
          ) : (
            <form onSubmit={handleCustom}>
              <button
                type="button"
                onClick={() => setMode('pick')}
                className="mb-4 flex cursor-pointer items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Orqaga
              </button>

              <div className="flex items-center justify-center gap-2.5 text-slate-300">
                {GOOGLE_LOGO}
                <span className="font-display text-sm font-bold text-white">Akkaunt yaratish</span>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <input
                  className="search-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ism va familiya"
                />
                <input
                  className="search-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email manzili"
                  type="email"
                  required
                />
              </div>
              {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

              <button type="submit" className="btn btn-primary mt-5 w-full !py-3">
                Davom etish
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
