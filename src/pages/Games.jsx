import { useEffect, useRef, useState } from 'react';
import { playClick, playCorrect, playWrong, playWin, playFlip } from '../services/sound';
import { similarity } from '../services/score';

let dictCache = null;
function loadDictionary() {
  if (!dictCache) {
    dictCache = import('../data/dictionary.js').then((mod) => mod.default);
  }
  return dictCache;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function speak(text, lang) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

const TABS = [
  { id: 'quiz', label: 'Viktorina', icon: '🧠', desc: '10 savol — to\'g\'ri javobni top' },
  { id: 'match', label: 'Juftini top', icon: '🃏', desc: 'So\'z va tarjimasini juftla' },
  { id: 'listen', label: 'Tingla va yoz', icon: '🎧', desc: 'Eshitib yoz — 60 soniya' },
];

export default function Games() {
  const [tab, setTab] = useState('quiz');

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-1.5 text-xs font-semibold text-gold-light">
          🎮 O'yinlar
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">
          O'ynab <span className="gradient-text">o'rganing</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
          So'zlarni viktorina, juftlash va eshitish o'yinlari bilan mustahkamlang — har biri ovozli.
        </p>
      </section>

      <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3 animate-fade-up" style={{ animationDelay: '0.08s' }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { setTab(t.id); playClick(); }}
            className={`glass-panel glass-panel-hover cursor-pointer rounded-2xl p-4 text-left ${tab === t.id ? '!border-gold/40' : ''}`}
          >
            <div className="text-2xl">{t.icon}</div>
            <p className="mt-2 font-display text-sm font-bold text-white">{t.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{t.desc}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 animate-fade-in" key={tab}>
        {tab === 'quiz' && <QuizGame />}
        {tab === 'match' && <MatchGame />}
        {tab === 'listen' && <ListenGame />}
      </div>
    </div>
  );
}

/* ============================================================
   VIKTORINA
============================================================ */

const QUIZ_SIZE = 10;

function QuizGame() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);

  const build = async () => {
    setLoading(true);
    setDone(false);
    setSelected(null);
    setScore(0);
    setIndex(0);
    const dict = await loadDictionary();
    const pool = shuffle(dict).slice(0, 400);
    const qs = [];
    for (let i = 0; i < QUIZ_SIZE && pool.length; i++) {
      const entry = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      const en = entry[0];
      const uz = entry[3].split(';')[0].trim();
      const reverse = Math.random() < 0.35;
      const prompt = reverse ? uz : en;
      const answer = reverse ? en : uz;
      const distractors = new Set();
      let guard = 0;
      while (distractors.size < 3 && guard < 200) {
        guard++;
        const d = pool[Math.floor(Math.random() * pool.length)];
        if (!d) break;
        const text = reverse ? d[0] : d[3].split(';')[0].trim();
        if (text && text !== answer && !distractors.has(text)) distractors.add(text);
      }
      qs.push({ prompt, answer, options: shuffle([answer, ...distractors]) });
    }
    setQuestions(qs);
    setLoading(false);
  };

  useEffect(() => {
    build();
  }, []);

  const pick = (option) => {
    if (selected) return;
    setSelected(option);
    if (option === questions[index].answer) {
      setScore((s) => s + 1);
      playCorrect();
    } else {
      playWrong();
    }
    setTimeout(() => {
      if (index + 1 >= questions.length) {
        setDone(true);
        playWin();
      } else {
        setIndex((i) => i + 1);
        setSelected(null);
      }
    }, 1100);
  };

  if (loading) {
    return (
      <div className="glass-panel flex flex-col items-center justify-center gap-3 rounded-3xl py-20">
        <div className="spinner" />
        <p className="text-sm text-slate-500">Savollar tayyorlanmoqda…</p>
      </div>
    );
  }

  if (done) {
    const percent = Math.round((score / questions.length) * 100);
    const emoji = percent >= 90 ? '🏆' : percent >= 60 ? '🎉' : percent >= 40 ? '💪' : '📚';
    return (
      <div className="glass-panel rounded-3xl px-6 py-14 text-center animate-fade-up">
        <div className="text-6xl">{emoji}</div>
        <h2 className="mt-4 font-display text-3xl font-bold text-white">
          {score} / {questions.length}
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {percent >= 90 ? "Ajoyib natija! Siz so'z ustasisiz." : percent >= 60 ? 'Yaxshi! Yana bir oz mashq qiling.' : 'Davom eting — har bir urinish o\'rganishdir.'}
        </p>
        <div className="mx-auto mt-4 h-2.5 max-w-xs overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-linear-to-r from-gold to-violet-premium transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <button type="button" className="btn btn-primary mt-7" onClick={build}>
          Qayta o'ynash
        </button>
      </div>
    );
  }

  const q = questions[index];
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 animate-fade-up">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-violet-premium/15 px-3 py-1.5 font-display text-sm font-bold text-violet-glow">
            {index + 1} / {questions.length}
          </span>
          <span className="rounded-xl bg-gold/10 px-3 py-1.5 font-display text-sm font-bold text-gold-light">
            ⭐ {score}
          </span>
        </div>
        <div className="h-2 flex-1 max-w-[200px] overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-linear-to-r from-gold to-violet-premium transition-all duration-500"
            style={{ width: `${((index + (selected ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="mt-6 text-center font-display text-2xl font-bold text-white sm:text-3xl">
        {q.prompt}
      </h2>
      <p className="mt-1 text-center text-xs uppercase tracking-widest text-slate-500">
        To'g'ri tarjimasini toping
      </p>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {q.options.map((option) => {
          let cls = 'quiz-option';
          if (selected) {
            if (option === q.answer) cls += ' quiz-correct';
            else if (option === selected) cls += ' quiz-wrong';
            else cls += ' quiz-dim';
          }
          return (
            <button key={option} type="button" className={cls} onClick={() => pick(option)}>
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   JUFTINI TOP
============================================================ */

const PAIR_COUNT = 6;

function MatchGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const lock = useRef(false);

  const build = async () => {
    lock.current = false;
    setWon(false);
    setMoves(0);
    setMatched([]);
    setFlipped([]);
    const dict = await loadDictionary();
    const pool = shuffle(dict).slice(0, 300);
    const pairs = [];
    for (let i = 0; i < PAIR_COUNT && pool.length; i++) {
      const entry = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      pairs.push({
        id: i,
        en: entry[0],
        uz: entry[3].split(';')[0].trim(),
      });
    }
    const deck = shuffle(pairs.flatMap((p) => [
      { key: `${p.id}-en`, pair: p.id, kind: 'en', text: p.en },
      { key: `${p.id}-uz`, pair: p.id, kind: 'uz', text: p.uz },
    ]));
    setCards(deck);
  };

  useEffect(() => {
    build();
  }, []);

  const clickCard = (card) => {
    if (lock.current || matched.includes(card.pair) || flipped.some((c) => c.key === card.key)) return;
    if (flipped.length === 2) return;
    playFlip();
    const next = [...flipped, card];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      lock.current = true;
      if (next[0].pair === next[1].pair) {
        const newMatched = [...matched, next[0].pair];
        setMatched(newMatched);
        playCorrect();
        setTimeout(() => {
          setFlipped([]);
          lock.current = false;
          if (newMatched.length === PAIR_COUNT) {
            setWon(true);
            playWin();
          }
        }, 450);
      } else {
        playWrong();
        setTimeout(() => {
          setFlipped([]);
          lock.current = false;
        }, 800);
      }
    }
  };

  const isFlipped = (card) => flipped.some((c) => c.key === card.key) || matched.includes(card.pair);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          Inglizcha so'z va o'zbekcha tarjimasini juftlang
        </p>
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-gold/10 px-3 py-1.5 font-display text-sm font-bold text-gold-light">
            Harakatlar: {moves}
          </span>
          <span className="rounded-xl bg-violet-premium/15 px-3 py-1.5 font-display text-sm font-bold text-violet-glow">
            {matched.length} / {PAIR_COUNT}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
        {cards.map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => clickCard(card)}
            className={`game-card ${isFlipped(card) ? 'matched' : ''}`}
            aria-label={isFlipped(card) ? card.text : 'Yashirin karta'}
          >
            <div className={`game-card-inner ${isFlipped(card) ? 'flipped' : ''}`}>
              <div className="game-card-face game-card-front">
                <span className="text-2xl">?</span>
              </div>
              <div className={`game-card-face game-card-back ${card.kind === 'en' ? 'game-card-en' : 'game-card-uz'}`}>
                {card.text}
              </div>
            </div>
          </button>
        ))}
      </div>

      {won && (
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/8 p-6 text-center animate-fade-up">
          <div className="text-4xl">🎉</div>
          <h3 className="mt-2 font-display text-xl font-bold text-white">
            Ajoyib! {moves} harakatda tugatdingiz
          </h3>
          <button type="button" className="btn btn-primary mt-4" onClick={build}>
            Qayta o'ynash
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   TINGLA VA YOZ
============================================================ */

const LISTEN_SECONDS = 60;

function ListenGame() {
  const [word, setWord] = useState(null);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [seconds, setSeconds] = useState(LISTEN_SECONDS);
  const [running, setRunning] = useState(true);
  const timerRef = useRef(null);

  const nextWord = async () => {
    const dict = await loadDictionary();
    const entry = dict[Math.floor(Math.random() * dict.length)];
    setWord({ text: entry[0], ipa: entry[2], uz: entry[3].split(';')[0].trim() });
    setInput('');
    setFeedback(null);
    setTimeout(() => speak(entry[0], 'en-US'), 150);
  };

  const start = async () => {
    setRunning(true);
    setScore(0);
    setCorrect(0);
    setSeconds(LISTEN_SECONDS);
    await nextWord();
  };

  useEffect(() => {
    start();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!running || seconds <= 0) {
      if (running && seconds <= 0) {
        setRunning(false);
        playWin();
      }
      return undefined;
    }
    timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [running, seconds]);

  const check = (e) => {
    e.preventDefault();
    if (!word || feedback) return;
    const sim = similarity(input, word.text);
    if (sim >= 0.75) {
      setFeedback({ ok: true, msg: "To'g'ri! +10 ball" });
      setScore((s) => s + 10);
      setCorrect((c) => c + 1);
      playCorrect();
    } else {
      setFeedback({ ok: false, msg: `To'g'ri javob: ${word.text}` });
      playWrong();
    }
    setTimeout(() => nextWord(), 1600);
  };

  const repeat = () => {
    if (word) speak(word.text, 'en-US');
  };

  if (!running) {
    return (
      <div className="glass-panel rounded-3xl px-6 py-14 text-center animate-fade-up">
        <div className="text-6xl">⏱️</div>
        <h2 className="mt-4 font-display text-3xl font-bold text-white">
          {score} ball
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {correct} ta so'z to'g'ri eshitildi · 60 soniyada
        </p>
        <button type="button" className="btn btn-primary mt-7" onClick={start}>
          Qayta boshlash
        </button>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`rounded-xl px-3 py-1.5 font-display text-sm font-bold ${seconds <= 10 ? 'bg-red-500/15 text-red-400' : 'bg-white/6 text-slate-300'}`}>
            ⏱ {seconds}s
          </span>
          <span className="rounded-xl bg-gold/10 px-3 py-1.5 font-display text-sm font-bold text-gold-light">
            ⭐ {score}
          </span>
        </div>
        <button type="button" className="icon-btn" onClick={repeat} title="Qayta tinglash" aria-label="Qayta tinglash">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        </button>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs uppercase tracking-widest text-slate-500">So'zni tinglang va yozing</p>
        <div className="mx-auto mt-4 flex h-24 w-24 items-center justify-center rounded-full border border-gold/25 bg-gold/8 text-4xl animate-pulse-glow">
          🎧
        </div>
      </div>

      <form onSubmit={check} className="mx-auto mt-6 max-w-md">
        <input
          className="search-input text-center !text-lg"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Eshitgan so'zingizni yozing…"
          autoComplete="off"
          spellCheck={false}
          autoFocus
        />
        <button type="submit" className="btn btn-primary mt-4 w-full" disabled={!input.trim() || !!feedback}>
          Tekshirish
        </button>
      </form>

      {feedback && (
        <p className={`mt-4 text-center font-display text-base font-bold ${feedback.ok ? 'text-emerald-400' : 'text-red-400'} animate-fade-in`}>
          {feedback.msg}
        </p>
      )}
    </div>
  );
}
