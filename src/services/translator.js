// The 12k-word dictionary is code-split: it is loaded lazily on first use,
// so the initial page load stays small and fast.

// ---------------------------------------------------------------
// Normalization
// ---------------------------------------------------------------

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[’‘`ʼ]/g, "'")
    // keep letters (latin + cyrillic), digits, spaces, apostrophes, hyphens
    .replace(/[^a-zа-яёўқғҳөің'0-9\s-]/gi, ' ')
    .replace(/[\s-]+/g, ' ')
    .trim();
}

function splitMeanings(meanings) {
  return meanings
    .split(';')
    .flatMap((m) => m.split(','))
    .map((m) => m.trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------
// Lazy dictionary maps (built once, in the background)
// ---------------------------------------------------------------

let mapsPromise = null;

function buildMaps(dictionary) {
  const enMap = new Map(); // normalized english -> entries
  const uzMap = new Map(); // normalized uzbek token/phrase -> entries

  for (const [word, type, transcript, meanings, countable] of dictionary) {
    const key = normalize(word);
    if (!key) continue;
    const entry = { word, type, transcript, meanings, countable };
    if (!enMap.has(key)) enMap.set(key, []);
    enMap.get(key).push(entry);

    const parts = splitMeanings(meanings);
    for (const part of parts) {
      const normalizedPart = normalize(part);
      if (!normalizedPart) continue;
      if (!uzMap.has(normalizedPart)) uzMap.set(normalizedPart, []);
      uzMap.get(normalizedPart).push(entry);
      // also index individual words so "tark" finds "tark qilmoq" -> abandon
      for (const token of normalizedPart.split(' ')) {
        if (token.length < 2) continue;
        if (!uzMap.has(token)) uzMap.set(token, []);
        if (!uzMap.get(token).includes(entry)) uzMap.get(token).push(entry);
      }
    }
  }
  return { enMap, uzMap };
}

function getMaps() {
  if (!mapsPromise) {
    mapsPromise = import('../data/dictionary.js').then((mod) => buildMaps(mod.default));
  }
  return mapsPromise;
}

/** Start loading the dictionary chunk in the background (no await). */
export function preloadDictionary() {
  getMaps().catch(() => {});
}

// ---------------------------------------------------------------
// Inflection fallbacks (running -> run, studies -> study, ...)
// ---------------------------------------------------------------

function inflectionCandidates(key) {
  const candidates = [];
  const push = (w) => {
    if (w && w.length >= 2) candidates.push(w);
  };

  if (key.endsWith('ing')) {
    const stem = key.slice(0, -3);
    push(stem);
    push(stem + 'e');
    if (stem.length > 1 && stem.endsWith(stem[stem.length - 1] + stem[stem.length - 1])) {
      push(stem.slice(0, -1));
    }
    if (stem.endsWith('ie')) push(stem.slice(0, -2) + 'y');
  }
  if (key.endsWith('ied')) push(key.slice(0, -3) + 'y');
  if (key.endsWith('ed')) {
    const stem = key.slice(0, -2);
    push(stem);
    push(stem + 'e');
    if (stem.length > 1 && stem.endsWith(stem[stem.length - 1] + stem[stem.length - 1])) {
      push(stem.slice(0, -1));
    }
  }
  if (key.endsWith('ies')) push(key.slice(0, -3) + 'y');
  if (key.endsWith('es')) {
    push(key.slice(0, -2));
    push(key.slice(0, -1));
  }
  if (key.endsWith('s') && !key.endsWith('ss')) push(key.slice(0, -1));
  if (key.endsWith('er')) push(key.slice(0, -2));
  if (key.endsWith('est')) push(key.slice(0, -3));
  if (key.endsWith('ly')) push(key.slice(0, -2));
  if (key.endsWith('ment')) push(key.slice(0, -4));

  return [...new Set(candidates)];
}

// ---------------------------------------------------------------
// Local dictionary lookups (async — awaits lazy maps)
// ---------------------------------------------------------------

async function lookupEnglish(text) {
  const { enMap } = await getMaps();
  const key = normalize(text);
  if (!key) return null;

  const exact = enMap.get(key);
  if (exact) return { entries: exact, matched: exact[0].word };

  for (const candidate of inflectionCandidates(key)) {
    const hit = enMap.get(candidate);
    if (hit) return { entries: hit, matched: hit[0].word };
  }
  return null;
}

async function lookupUzbek(text) {
  const { uzMap } = await getMaps();
  const key = normalize(text);
  if (!key) return null;

  const exact = uzMap.get(key);
  if (exact) return { entries: exact, matched: exact[0].word };

  // try partial tokens for multi-word input ("tark qil" -> tark qilmoq)
  if (key.includes(' ')) {
    const tokens = key.split(' ');
    for (let len = Math.min(tokens.length, 2); len >= 1; len--) {
      const phrase = tokens.slice(0, len).join(' ');
      const hit = uzMap.get(phrase);
      if (hit) return { entries: hit, matched: hit[0].word };
    }
  }
  return null;
}

// ---------------------------------------------------------------
// Online translation (Google free endpoint + MyMemory fallback)
// ---------------------------------------------------------------

async function translateGoogle(text, from, to) {
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx' +
    `&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('google-translate-http');
  const data = await res.json();
  const segments = Array.isArray(data?.[0]) ? data[0] : [];
  const translated = segments.map((seg) => (seg && seg[0]) || '').join('');
  if (!translated.trim()) throw new Error('google-translate-empty');
  return translated.trim();
}

async function translateMyMemory(text, from, to) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data?.responseStatus !== 200) throw new Error('mymemory-status');
  const translated = data?.responseData?.translatedText;
  if (!translated || /^[A-Z]\/\//.test(translated)) throw new Error('mymemory-empty');
  return translated;
}

// ---------------------------------------------------------------
// Public API
// ---------------------------------------------------------------

export const LANGUAGES = {
  en: { code: 'en', label: 'Inglizcha', native: 'English', flag: '🇬🇧', tts: 'en-US' },
  uz: { code: 'uz', label: "O'zbekcha", native: "O'zbek tili", flag: '🇺🇿', tts: 'uz-UZ' },
  ru: { code: 'ru', label: 'Ruscha', native: 'Русский', flag: '🇷🇺', tts: 'ru-RU' },
};

export function isSingleWord(text) {
  return text.trim().split(/\s+/).length === 1;
}

/**
 * Translate any text. Local 10k+ dictionary is tried first (fast, rich result);
 * anything not found falls back to live online translation so EVERY word works.
 */
export async function translate(text, { from, to }) {
  const input = String(text || '').trim();
  if (!input) return null;

  const single = isSingleWord(input);

  // English -> Uzbek: local dictionary has rich entries
  if (from === 'en' && to === 'uz') {
    const hit = single ? await lookupEnglish(input) : null;
    if (hit) {
      return {
        kind: 'dictionary',
        direction: 'en-uz',
        entries: hit.entries,
        matched: hit.matched,
        text: hit.entries.map((e) => e.meanings).join('; '),
      };
    }
  }

  // Uzbek -> English: reverse lookup in the same dictionary
  if (from === 'uz' && to === 'en') {
    const hit = await lookupUzbek(input);
    if (hit) {
      return {
        kind: 'dictionary',
        direction: 'uz-en',
        entries: hit.entries,
        matched: hit.matched,
        text: hit.entries.map((e) => e.word).join(', '),
      };
    }
  }

  // Everything else goes online — ANY word/phrase gets translated.
  try {
    const onlineText = await translateGoogle(input, from, to);
    return { kind: 'online', text: onlineText };
  } catch {
    try {
      const onlineText = await translateMyMemory(input, from, to);
      return { kind: 'online', text: onlineText };
    } catch {
      return { kind: 'error', text: 'Tarjima qilib bo\u2019lmadi. Internet aloqani tekshiring.' };
    }
  }
}
