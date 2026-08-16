import { useEffect, useState } from 'react';
import { playCorrect, playWrong, playClick } from '../services/sound';
import { similarity } from '../services/score';

const SPEECH_REC = typeof window !== 'undefined'
  ? window.SpeechRecognition || window.webkitSpeechRecognition
  : null;

function speak(text, lang) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.85;
  window.speechSynthesis.speak(u);
}

function scoreLabel(percent) {
  if (percent >= 90) return { emoji: '🏆', text: 'Mukammal talaffuz!' };
  if (percent >= 75) return { emoji: '🎉', text: 'Juda yaxshi!' };
  if (percent >= 55) return { emoji: '💪', text: 'Yaxshi, yana takrorlang.' };
  return { emoji: '📚', text: 'Yana bir bor tinglab takrorlang.' };
}

export default function Pronunciation() {
  const [word, setWord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [score, setScore] = useState(null);
  const [history, setHistory] = useState([]);
  const [supported] = useState(!!SPEECH_REC);

  const pickWord = async () => {
    setLoading(true);
    setScore(null);
    setHeard('');
    const dict = await import('../data/dictionary.js');
    const entry = dict.default[Math.floor(Math.random() * dict.default.length)];
    setWord({ text: entry[0], ipa: entry[2], uz: entry[3].split(';')[0].trim() });
    setLoading(false);
    setTimeout(() => speak(entry[0], 'en-US'), 200);
  };

  useEffect(() => {
    pickWord();
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const hear = () => {
    if (word) speak(word.text, 'en-US');
  };

  const record = () => {
    if (!SPEECH_REC || !word || listening) return;
    const rec = new SPEECH_REC();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    setScore(null);
    rec.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      setHeard(transcript);
      const percent = Math.round(similarity(transcript, word.text) * 100);
      setScore(percent);
      if (percent >= 75) playCorrect();
      else playWrong();
      setHistory((h) => [{ word: word.text, heard: transcript, score: percent }, ...h].slice(0, 8));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const checkTyped = (e) => {
    e.preventDefault();
    if (!word || score !== null) return;
    const typed = e.target.elements.typed.value.trim();
    if (!typed) return;
    setHeard(typed);
    const percent = Math.round(similarity(typed, word.text) * 100);
    setScore(percent);
    if (percent >= 75) playCorrect();
    else playWrong();
    setHistory((h) => [{ word: word.text, heard: typed, score: percent }, ...h].slice(0, 8));
  };

  const feedback = score !== null ? scoreLabel(score) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-1.5 text-xs font-semibold text-gold-light">
          🎤 Talaffuz
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">
          Talaffuzni <span className="gradient-text">mashq qiling</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
          So'zni tinglang, mikrofonda takrorlang — tizim talaffuzingizni baholaydi.
        </p>
      </section>

      <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-9 animate-fade-up" style={{ animationDelay: '0.08s' }}>
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <div className="spinner" />
            <p className="text-sm text-slate-500">So'z tanlanmoqda…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">{word.text}</h2>
              <button type="button" className="icon-btn h-11 w-11" onClick={hear} title="Tinglash" aria-label="Tinglash">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400">
              {word.ipa && <span className="rounded-lg border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-slate-300">{word.ipa}</span>}
              <span className="rounded-lg bg-violet-premium/12 px-2.5 py-1 text-violet-glow">{word.uz}</span>
            </div>

            {score === null ? (
              <>
                <button
                  type="button"
                  onClick={record}
                  disabled={!supported || listening}
                  className={`mt-8 flex h-24 w-24 items-center justify-center rounded-full border-2 transition-all ${listening ? 'mic-listening border-red-400 bg-red-500/15' : 'border-gold/35 bg-gold/8 hover:scale-105'}`}
                  title={supported ? 'Mikrofonda gapiring' : 'Mikrofon qo\'llab-quvvatlanmaydi'}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={listening ? '#f87171' : '#d9b64a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <path d="M12 19v3" />
                  </svg>
                </button>
                <p className="mt-3 text-sm text-slate-500">
                  {listening ? 'Eshitilyapti… gapiring' : supported ? 'Mikrofonda so\'zni takrorlang' : 'Bu brauzer mikrofonga ruxsat bermaydi — pastda yozib tekshiring'}
                </p>

                <form onSubmit={checkTyped} className="mt-6 flex w-full max-w-md gap-2.5">
                  <input
                    name="typed"
                    className="search-input"
                    placeholder="Eshitganingizni yozing…"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <button type="submit" className="btn btn-ghost shrink-0 !px-4">
                    Tekshirish
                  </button>
                </form>
              </>
            ) : (
              <div className="mt-8 w-full max-w-md text-center animate-fade-up">
                <div className={`text-6xl ${score >= 75 ? 'animate-pulse-glow' : ''}`}>{feedback.emoji}</div>
                <div className="mt-3 flex items-center justify-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${score >= 75 ? 'bg-linear-to-r from-emerald-400 to-emerald-500' : 'bg-linear-to-r from-red-400 to-amber-400'}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <span className="font-display text-2xl font-bold text-white">{score}%</span>
                </div>
                <p className="mt-2 font-display text-lg font-bold text-gold-light">{feedback.text}</p>
                {heard && <p className="mt-1 text-sm text-slate-500">Siz: “{heard}”</p>}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button type="button" className="btn btn-primary" onClick={hear}>🔊 Qayta tinglash</button>
                  <button type="button" className="btn btn-ghost" onClick={() => { playClick(); pickWord(); }}>
                    Keyingi so'z →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {history.length > 0 && (
        <div className="mt-6 animate-fade-up">
          <p className="eyebrow">Oxirgi urinishlar</p>
          <div className="mt-3 flex flex-col gap-2">
            {history.map((h, i) => (
              <div key={i} className="dict-row !grid-cols-[1fr_auto] items-center">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-white">{h.word}</p>
                  <p className="truncate text-xs text-slate-500">Siz: “{h.heard}”</p>
                </div>
                <span className={`font-display text-lg font-bold ${h.score >= 75 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {h.score}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
