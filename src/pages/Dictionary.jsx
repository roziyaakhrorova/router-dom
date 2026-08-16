import { useEffect, useMemo, useState } from 'react';
import { DICTIONARY_SIZE } from '../data/meta';

const PAGE_SIZE = 60;

const TYPES = [
  { value: '', label: 'Hammasi' },
  { value: 'noun', label: 'Ot (noun)' },
  { value: 'verb', label: 'Fe\'l (verb)' },
  { value: 'adj', label: 'Sifat (adj)' },
  { value: 'adv', label: 'Ravish (adv)' },
  { value: 'pron', label: 'Olmosh (pron)' },
  { value: 'prep', label: 'Predlog (prep)' },
  { value: 'other', label: 'Boshqalar' },
];

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

function chipClass(type) {
  const t = String(type || '').split('/')[0].trim().toLowerCase();
  const map = {
    noun: 'type-chip-noun',
    verb: 'type-chip-verb',
    adj: 'type-chip-adj',
    adv: 'type-chip-adv',
  };
  return `type-chip ${map[t] || ''}`;
}

function matchesType(entry, type) {
  if (!type) return true;
  const t = entry[1].split('/');
  if (type === 'other') {
    return !TYPES.some(({ value }) => value && value !== 'other' && t.includes(value));
  }
  return t.includes(type);
}

export default function Dictionary() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [letter, setLetter] = useState('');
  const [page, setPage] = useState(1);
  const [entries, setEntries] = useState(null);

  // The 12k-word dictionary chunk is loaded on demand — only when this page opens.
  useEffect(() => {
    let active = true;
    import('../data/dictionary.js').then((mod) => {
      if (active) setEntries(mod.default);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!entries) return [];
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (letter && entry[0][0]?.toUpperCase() !== letter) return false;
      if (!matchesType(entry, type)) return false;
      if (!q) return true;
      return entry[0].toLowerCase().includes(q) || entry[3].toLowerCase().includes(q);
    });
  }, [entries, query, type, letter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageEntries = entries ? filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE) : [];

  const pageNumbers = useMemo(() => {
    const nums = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    for (let i = start; i <= end; i++) nums.push(i);
    return nums;
  }, [currentPage, totalPages]);

  const resetPage = () => setPage(1);

  if (!entries) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-1.5 text-xs font-semibold text-gold-light">
            📖 To'liq lug'at
          </div>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">
            Lug'at — <span className="gradient-text">{DICTIONARY_SIZE.toLocaleString('ru-RU')} so'z</span>
          </h1>
        </section>
        <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center justify-center gap-3 py-20">
          <div className="spinner" />
          <p className="text-sm text-slate-500">Lug'at yuklanmoqda…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* ---------- Header ---------- */}
      <section className="text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-1.5 text-xs font-semibold text-gold-light">
          📖 To'liq lug'at
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">
          Lug'at — <span className="gradient-text">{DICTIONARY_SIZE.toLocaleString('ru-RU')} so'z</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
          Barcha so'zlar shu yerda — qidiring, harf va so'z turi bo'yicha filtrlang.
          Har bir so'zda transkripsiya va o'zbekcha ma'nosi bor.
        </p>
      </section>

      {/* ---------- Controls ---------- */}
      <section className="mx-auto mt-8 max-w-5xl animate-fade-up" style={{ animationDelay: '0.08s' }}>
        <div className="glass-panel rounded-2xl p-4 sm:p-5">
          <div className="relative">
            <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              className="search-input"
              value={query}
              onChange={(e) => { setQuery(e.target.value); resetPage(); }}
              placeholder="Inglizcha yoki o'zbekcha so'z qidiring…"
              spellCheck={false}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                className={`filter-chip ${type === t.value ? 'active' : ''}`}
                onClick={() => { setType(t.value); resetPage(); }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-white/6 pt-3.5">
            <button
              type="button"
              className={`filter-chip !px-3 !py-1.5 !text-[11.5px] ${letter === '' ? 'active' : ''}`}
              onClick={() => { setLetter(''); resetPage(); }}
            >
              Barchasi
            </button>
            {LETTERS.map((l) => (
              <button
                key={l}
                type="button"
                className={`filter-chip !px-2.5 !py-1.5 !text-[11.5px] ${letter === l ? 'active' : ''}`}
                onClick={() => { setLetter(l); resetPage(); }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between px-1 text-sm text-slate-400">
          <span>
            <b className="text-gold-light">{filtered.length.toLocaleString('ru-RU')}</b> ta so'z topildi
            {query && <> — "<span className="text-white">{query}</span>" bo'yicha</>}
          </span>
          <span className="hidden sm:block">
            {filtered.length > 0 && <>Sahifa <b className="text-white">{currentPage}</b> / {totalPages}</>}
          </span>
        </div>
      </section>

      {/* ---------- List ---------- */}
      <section className="mx-auto mt-4 max-w-5xl">
        {pageEntries.length === 0 ? (
          <div className="glass-panel rounded-2xl py-16 text-center">
            <div className="text-4xl">🔍</div>
            <p className="mt-3 font-display text-lg font-semibold text-white">Hech narsa topilmadi</p>
            <p className="mt-1 text-sm text-slate-500">Boshqa so'z yozib ko'ring yoki filtrlarni tozalang</p>
            <button
              type="button"
              className="btn btn-ghost mt-5"
              onClick={() => { setQuery(''); setType(''); setLetter(''); setPage(1); }}
            >
              Filtrlarni tozalash
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5 stagger">
            {pageEntries.map((entry, i) => (
              <div key={`${entry[0]}-${i}`} className="dict-row">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[17px] font-bold text-white">{entry[0]}</h3>
                    {entry[1] && <span className={chipClass(entry[1])}>{entry[1]}</span>}
                  </div>
                  {entry[2] && (
                    <p className="mt-1 font-mono text-[13px] text-slate-500">{entry[2]}</p>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] leading-relaxed text-slate-200">{entry[3]}</p>
                  {entry[4] && (
                    <p className="mt-1 text-xs text-slate-500">Sanoq: {entry[4]}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ---------- Pagination ---------- */}
      {totalPages > 1 && (
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-2">
          <button type="button" className="page-btn" disabled={currentPage === 1} onClick={() => setPage(1)} title="Birinchi sahifa">
            «
          </button>
          <button type="button" className="page-btn" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
            ←
          </button>
          {pageNumbers[0] > 1 && <span className="px-1 text-slate-600">…</span>}
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`page-btn ${n === currentPage ? 'active' : ''}`}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          {pageNumbers[pageNumbers.length - 1] < totalPages && <span className="px-1 text-slate-600">…</span>}
          <button type="button" className="page-btn" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
            →
          </button>
          <button type="button" className="page-btn" disabled={currentPage === totalPages} onClick={() => setPage(totalPages)} title="Oxirgi sahifa">
            »
          </button>
        </div>
      )}

      <p className="mt-8 text-center text-xs text-slate-600">
        Jami {DICTIONARY_SIZE.toLocaleString('ru-RU')} ta so'z — barchasi ko'rinib turibdi · {totalPages.toLocaleString('ru-RU')} sahifa
      </p>
    </div>
  );
}
