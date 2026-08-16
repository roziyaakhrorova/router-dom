# Tarjimon Pro — Lug'at va Tarjimon

Professional tarjimon va lug'at ilovasi. React + Vite + React Router DOM.

## Imkoniyatlar

- **Tarjimon** — istalgan so'z yoki gapni tarjima qiladi:
  - 12 618 so'zlik o'zbekcha–inglizcha lug'atdan **tezkor** izlash (transkripsiya, so'z turi, ma'nolar bilan)
  - Lug'atda topilmagan so'zlar uchun **onlayn tarjima** (Google Translate + MyMemory fallback) — har qanday so'z tarjima qilinadi
  - Yo'nalishlar: Inglizcha ↔ O'zbekcha, Ruscha ham qo'shilgan
  - Ovozli o'qish (TTS) va nusxalash tugmalari
- **Lug'at** — barcha 12 618 so'z:
  - Qidiruv (inglizcha yoki o'zbekcha)
  - Harf (A–Z) va so'z turi bo'yicha filtr
  - 60 tadan sahifalash — hamma so'zlar ko'rinib turadi
- **Kirish / Chiqish** — demo profil bilan tizimga kirish va chiqish tugmalari (localStorage'da saqlanadi)

## Ishga tushirish

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run lint     # oxlint
```

## Lug'at ma'lumotlari

Lug'at `scripts/build-dictionary.js` yordamida
[Boxodir0606/English_Uzbek_Dictionary](https://github.com/Boxodir0606/English_Uzbek_Dictionary) bazasidan
`src/data/dictionary.js` fayliga qurilgan:

```bash
node scripts/build-dictionary.js <dictionary.db>
```

Har bir yozuv: `[inglizcha, so'z turi, transkripsiya, o'zbekcha ma'nolar, sanoq]`.

## Tuzilishi

```
src/
  auth.js                 # auth context, useAuth, demo foydalanuvchilar
  context/AuthContext.jsx # AuthProvider (localStorage)
  data/dictionary.js      # 12 618 so'zlik lug'at (generated)
  services/translator.js  # lug'at izlash + onlayn tarjima logikasi
  pages/Translator.jsx    # tarjimon sahifasi
  pages/Dictionary.jsx    # lug'at sahifasi
  pages/Login.jsx         # kirish sahifasi
```
