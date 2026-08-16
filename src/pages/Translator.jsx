import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, translate, preloadDictionary } from '../services/translator';
import { DICTIONARY_SIZE } from '../data/meta';

const SWAP_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3 4 7l4 4" />
    <path d="M4 7h16" />
    <path d="m16 21 4-4-4-4" />
    <path d="M20 17H4" />
  </svg>
);

const COPY_ICON = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const SPEAK_ICON = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const CHECK_ICON = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const SPEAKING = 'speechSynthesis' in window;

function speak(text, lang) {
  if (!SPEAKING) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

const CHIP_COLORS = {
  noun: 'type-chip-noun',
  verb: 'type-chip-verb',
  adj: 'type-chip-adj',
  adv: 'type-chip-adv',
};

const PLACEHOLDERS = {
  'en-uz': "Inglizcha so'z yoki gap yozing… e.g. beautiful, running, I love learning",
  'uz-en': "O'zbekcha so'z yoki gap yozing… e.g. go'zal, ishlamoq, men o'qishni yaxshi ko'raman",
  'en-ru': 'Type a word or sentence…',
  'ru-en': 'Введите слово или предложение…',
  'uz-ru': "O'zbekcha so'z yoki gap yozing…",
  'ru-uz': 'Введите слово или предложение…',
};

export default function Translator() {
  const [from, setFrom] = useState('en');
  const [to, setTo] = useState('uz');
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const requestId = useRef(0);

  // Start loading the 12k-word dictionary in the background while the user reads the page
  useEffect(() => {
    preloadDictionary();
  }, []);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setResult(null);
  };

  useEffect(() => {
    // Debounced live translation — works for ANY word, dictionary first, online fallback
    const id = ++requestId.current;
    const value = input.trim();
    if (!value) {
      setResult(null);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      const res = await translate(value, { from, to });
      if (requestId.current === id) {
        setResult(res);
        setLoading(false);
      }
    }, 550);
    return () => clearTimeout(timer);
  }, [input, from, to]);

  const handleCopy = async () => {
    if (!result?.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const key = `${from}-${to}`;
  const outputLang = LANGUAGES[to].tts;
  const isDict = result?.kind === 'dictionary';
  const isError = result?.kind === 'error';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* ---------- Hero ---------- */}
      <section className="text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-1.5 text-xs font-semibold text-gold-light">
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
          {DICTIONARY_SIZE.toLocaleString('ru-RU')} so'zli lug'at · 3 til
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Har qanday so'zni <span className="gradient-text">tarjima</span> qiling
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
          Lug'atimizdagi {DICTIONARY_SIZE.toLocaleString('ru-RU')} ta so'z tezda topiladi,
          topilmasa ham — onlayn tarjima orqali <b className="text-white">har qanday</b> so'z va gap tarjima qilinadi.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <span className="flex items-center gap-2"><span className="text-gold">⚡</span> Tezkor</span>
          <span className="flex items-center gap-2"><span className="text-gold">📖</span> Transkripsiya</span>
          <span className="flex items-center gap-2"><span className="text-gold">🔊</span> Ovozli o'qish</span>
          <span className="flex items-center gap-2"><span className="text-gold">🌐</span> Onlayn zaxira</span>
        </div>
      </section>

      {/* ---------- Translator card ---------- */}
      <section className="mx-auto mt-10 max-w-5xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
        <div className="glass-panel overflow-hidden rounded-3xl">
          {/* Direction bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 bg-white/2 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <select className="lang-select" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Qaysi tildan">
                {Object.values(LANGUAGES).map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                ))}
              </select>
              <button type="button" onClick={swap} className="icon-btn" title="Yo'nalishni almashtirish" aria-label="Almashtirish">
                {SWAP_ICON}
              </button>
              <select className="lang-select" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Qaysi tilga">
                {Object.values(LANGUAGES).map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                ))}
              </select>
            </div>
            <span className="hidden text-[11px] uppercase tracking-widest text-slate-500 sm:block">
              {LANGUAGES[from].native} → {LANGUAGES[to].native}
            </span>
          </div>

          <div className="grid lg:grid-cols-2">
            {/* Input */}
            <div className="flex flex-col p-5 sm:p-6">
              <textarea
                className="trans-textarea"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={PLACEHOLDERS[key] || 'So\'z yoki gap yozing…'}
                rows={6}
                spellCheck={false}
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {input.length > 0 ? `${input.trim().split(/\s+/).filter(Boolean).length} ta so'z · ${input.length} belgi` : 'So\'z yoki butun gap yozing'}
                </span>
                {input.trim() && (
                  <button type="button" className="icon-btn" onClick={() => speak(input, LANGUAGES[from].tts)} title="O'qish" aria-label="O'qish">
                    {SPEAK_ICON}
                  </button>
                )}
              </div>
            </div>

            {/* Output */}
            <div className="flex flex-col border-t border-white/6 bg-midnight/50 p-5 sm:p-6 lg:border-l lg:border-t-0">
              {loading && (
                <div className="flex min-h-[150px] flex-1 flex-col items-center justify-center gap-3">
                  <div className="spinner" />
                  <p className="text-sm text-slate-500">Tarjima qilinmoqda…</p>
                </div>
              )}

              {!loading && !input.trim() && (
                <div className="flex min-h-[150px] flex-1 flex-col items-center justify-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-premium/12 text-2xl">💬</div>
                  <p className="max-w-[260px] text-sm text-slate-500">
                    Tarjima natijasi shu yerda ko'rinadi
                  </p>
                </div>
              )}

              {!loading && input.trim() && result && (
                <div className="flex flex-1 flex-col animate-fade-in">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className={`source-badge ${isDict ? 'source-badge-dict' : isError ? '' : 'source-badge-online'}`}>
                      {isDict ? (
                        <>📖 Lug'atdan topildi</>
                      ) : isError ? (
                        <>⚠️ Xatolik</>
                      ) : (
                        <>🌐 Onlayn tarjima</>
                      )}
                    </span>
                    <div className="flex items-center gap-2">
                      {result.text && (
                        <>
                          <button type="button" className="icon-btn" onClick={handleCopy} title="Nusxalash" aria-label="Nusxalash">
                            {copied ? CHECK_ICON : COPY_ICON}
                          </button>
                          <button type="button" className="icon-btn" onClick={() => speak(result.text, outputLang)} title="O'qish" aria-label="O'qish">
                            {SPEAK_ICON}
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {isDict ? (
                    <div className="flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{result.entries[0].word}</h2>
                        {result.entries[0].transcript && (
                          <span className="rounded-lg border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-sm text-slate-300">
                            {result.entries[0].transcript}
                          </span>
                        )}
                        {result.entries[0].type && (
                          <span className={`type-chip ${CHIP_COLORS[result.entries[0].type.split('/')[0]] || ''}`}>
                            {result.entries[0].type}
                          </span>
                        )}
                        {result.entries[0].countable && (
                          <span className="rounded-lg border border-white/10 bg-white/4 px-2 py-0.5 text-xs text-slate-400">
                            {result.entries[0].countable}
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-lg leading-relaxed text-gold-light sm:text-xl">{result.text}</p>
                      {result.matched && result.matched !== result.entries[0].word && (
                        <p className="mt-2 text-xs text-slate-500">So'z shakli: <b className="text-slate-300">{result.matched}</b> → lug'at shakli</p>
                      )}
                    </div>
                  ) : (
                    <p className="flex-1 whitespace-pre-wrap text-lg leading-relaxed text-white sm:text-xl">{result.text}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-600">
          Lug'atda topilmagan so'zlar avtomatik ravishda onlayn tarjima qilinadi — istalgan so'z yoki gapni yozing.
        </p>
      </section>
    </div>
  );
}
