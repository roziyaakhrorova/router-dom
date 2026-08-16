import { Link, useNavigate } from 'react-router-dom';

const openings = [
  {
    id: 'senior-react-dev',
    title: 'Senior React Developer',
    type: 'To\'liq vaqt',
    location: 'Toshkent / Remote',
    salary: '15 000 000 — 25 000 000 so\'m',
    desc: 'React Router, TypeScript va zamonaviy frontend arxitektura bilim talab qilinadi.',
  },
  {
    id: 'ui-designer',
    title: 'UI/UX Designer',
    type: 'To\'liq vaqt',
    location: 'Toshkent',
    salary: '10 000 000 — 18 000 000 so\'m',
    desc: 'Figma, design systems va dark premium UI tajribasi kerak.',
  },
  {
    id: 'backend-engineer',
    title: 'Backend Engineer',
    type: 'To\'liq vaqt',
    location: 'Remote',
    salary: '12 000 000 — 22 000 000 so\'m',
    desc: 'Node.js, PostgreSQL, REST/GraphQL API ishlab chiqish.',
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    type: 'To\'liq vaqt',
    location: 'Toshkent / Berlin',
    salary: '14 000 000 — 24 000 000 so\'m',
    desc: 'Docker, CI/CD, AWS va monitoring tizimlari.',
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    type: 'To\'liq vaqt',
    location: 'Toshkent',
    salary: '8 000 000 — 14 000 000 so\'m',
    desc: 'Cypress, Jest va E2E testlar yozish tajribasi.',
  },
  {
    id: 'intern-frontend',
    title: 'Frontend Intern',
    type: 'Stajirovka',
    location: 'Toshkent',
    salary: '3 000 000 — 5 000 000 so\'m',
    desc: 'React asoslari bilgan talabalar uchun 6 oylik stajirovka.',
  },
];

const benefits = [
  { icon: '💰', title: 'Raqobatbardosh maosh', desc: 'Bozor darajasidagi maosh va yillik bonus.' },
  { icon: '🏠', title: 'Remote ish', desc: 'Hybrid yoki to\'liq remote format.' },
  { icon: '📚', title: 'O\'qish byudjeti', desc: 'Kurslar, konferensiyalar va kitoblar uchun.' },
  { icon: '🏥', title: 'Sog\'liqni saqlash', desc: ' Tibbiy sug\'urta va sport zaliga abonement.' },
  { icon: '🌴', title: 'Ta\'til', desc: '24 kun pullik ta\'til + bayram kunlari.' },
  { icon: '💻', title: 'Jihozlar', desc: 'MacBook Pro yoki ekvivalent + monitor.' },
  { icon: '🚀', title: 'O\'sish yo\'li', desc: 'Har 6 oyda daraja va maosh ko\'rib chiqish.' },
  { icon: '🎉', title: 'Jamoa tadbirlari', desc: 'Kvartalik offsite, hackathon va game night.' },
  { icon: '🤝', title: 'Mentorlik', desc: 'Katta darajali mutaxassislar bilan juftlashish.' },
];

const stats = [
  { value: '45+', label: 'Jamoa a\'zolari' },
  { value: '12', label: 'Davlatdagi xodimlar' },
  { value: '97%', label: 'Xodimlar qoniqishi' },
  { value: '3 yil', label: 'O\'rtacha ish staji' },
  { value: '6', label: 'Ochiq vakansiya' },
  { value: '50+', label: 'Yillik o\'qish soatlari' },
];

const hireSteps = [
  { step: '01', title: 'Ariza topshirish', desc: 'Vakansiya bo\'yicha ariza yuborasiz yoki CVingizni qoldirasiz.' },
  { step: '02', title: 'Telefon suhbat', desc: '30 daqiqalik suhbat — kompaniya va rolni muhokama qilamiz.' },
  { step: '03', title: 'Texnik topshiriq', desc: 'Amaliy topshiriq yoki live coding sessiyasi (2-3 soat).' },
  { step: '04', title: 'Texnik intervyu', desc: 'Jamoa bilan chuqur texnik suhbat va arxitektura muhokamasi.' },
  { step: '05', title: 'Taklif va onboard', desc: 'Taklif xati, shartnoma va birinchi hafta onboard dasturi.' },
];

const culturePoints = [
  {
    icon: '🗣️',
    title: 'Ochiq muloqot',
    text: 'Har kim o\'z fikrini erkin bildiradi. Fikrlar baholanadi, odamlar emas. Har hafta all-hands uchrashuv va ochiq Q&A sessiyalari o\'tkaziladi.',
  },
  {
    icon: '📖',
    title: 'Doimiy o\'rganish',
    text: 'Har oy bir texnologik talk tashkil qilinadi. Xodimlar konferensiyalarga yuboriladi va yangi bilimlarni jamoa bilan bo\'lishadi.',
  },
  {
    icon: '🤗',
    title: 'Qo\'llab-quvvatlash',
    text: 'Code review jarayoni o\'rganish vositasi sifatida qurilgan, tanqid emas. Yangi xodimlar uchun shaxsiy mentor tayinlanadi.',
  },
  {
    icon: '⚖️',
    title: 'Muvozanat',
    text: 'Ish-hayot muvozanatiga qat\'iy rioya qilamiz. Ortiqcha ish vaqtini rag\'batlantirmaymiz — natijaga qaraymiz.',
  },
  {
    icon: '🌱',
    title: 'O\'sish imkoniyati',
    text: 'Har bir xodim uchun shaxsiy o\'sish rejasi tuziladi. Daraja ko\'tarilish mezonlari shaffof va hujjatlashtirilgan.',
  },
  {
    icon: '🎯',
    title: 'Maqsadga intilish',
    text: 'Har kvartal jamoa va shaxsiy maqsadlar belgilanadi. Natijalar ommaviy muhokama qilinadi va nishonlanadi.',
  },
];

const testimonials = [
  {
    name: 'Aziz Karimov',
    role: 'CEO & Lead Developer',
    text: 'Bu yerda ishlash — har kuni yangi narsa o\'rganish. Jamoamiz eng yaxshi mutaxassislardan iborat va ular bilan ishlash zavqli.',
  },
  {
    name: 'Malika Tosheva',
    role: 'Creative Director',
    text: 'Ochiq muloqot va o\'sish imkoniyatlari bizni eng yaxshi ish joyiga aylantiradi. 4 yildan beri shu yerdaman va afsuslanmayman.',
  },
  {
    name: 'Jasur Rahimov',
    role: 'Senior Backend Engineer',
    text: 'Texnik daraja juda yuqori. Code review va mentorlik tizimi orqali bir yilda ikki barobar o\'sdim.',
  },
];

const faqs = [
  { q: 'Intervyu jarayoni qancha vaqt oladi?', a: 'Odatda 1-2 hafta. Ariza topshirilgach 3 ish kuni ichida javob beramiz. Har bir bosqichdan keyin natija haqida xabar beramiz.' },
  { q: 'Remote ishlash mumkinmi?', a: 'Ha. Ko\'p rollar to\'liq remote yoki hybrid formatda. Vaqt zonasi mos kelsa, dunyoning istalgan nuqtasidan ishlash mumkin.' },
  { q: 'Stajirovka imkoniyati bormi?', a: 'Ha, har yili Frontend Intern dasturi o\'tkaziladi. 6 oylik stajirovkadan so\'ng eng yaxshi stajorlar to\'liq vaqtga olinadi.' },
  { q: 'Chevroningiz bormi?', a: 'Kompaniyaning o\'sish yo\'li mavjud: Junior → Middle → Senior → Lead. Har 6 oyda maosh va daraja ko\'rib chiqiladi.' },
  { q: 'Qanday texnologiyalardan foydalanasiz?', a: 'Frontend: React 19, React Router v7, Vite, Tailwind 4, TypeScript. Backend: Node.js, PostgreSQL, GraphQL. DevOps: Docker, AWS, GitHub Actions.' },
];

export default function Careers() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 pt-24 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Karyera</span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Jamoamizga <span className="gradient-text">qo&apos;shiling</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            45+ mutaxassis bilan birgalikda dunyoga daraja loyihalar yarating.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel glow-border rounded-2xl p-6 text-center transition hover:-translate-y-1 hover:border-gold/30"
            >
              <p className="text-3xl font-bold text-gold-light">{stat.value}</p>
              <p className="mt-2 text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Imtiyozlar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Nima <span className="gradient-text">taklif qilamiz?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Xodimlarimizga har tomonlama qulay muhit yaratamiz.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="glass-panel rounded-2xl p-6 transition hover:-translate-y-1 hover:border-gold/25">
                <span className="text-2xl">{b.icon}</span>
                <h3 className="mt-3 font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Vakansiyalar
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">Ochiq vakansiyalar</h2>
            </div>
            <span className="rounded-full border border-gold/20 bg-gold/10 px-4 py-1.5 text-sm text-gold-light">
              {openings.length} ta ochiq rol
            </span>
          </div>
          <div className="mt-8 space-y-4">
            {openings.map((job) => (
              <div
                key={job.id}
                className="glass-panel flex flex-col gap-4 rounded-2xl p-8 transition hover:border-gold/20 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span>{job.type}</span>
                    <span>·</span>
                    <span>{job.location}</span>
                    <span>·</span>
                    <span className="text-gold">{job.salary}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">{job.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact', { state: { service: `Vakansiya: ${job.title}` } })}
                  className="shrink-0 cursor-pointer rounded-xl bg-violet-premium/20 px-6 py-3 text-sm font-medium text-violet-glow transition hover:bg-violet-premium/30"
                >
                  Ariza yuborish
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Jarayon
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Tanlov <span className="gradient-text">jarayoni</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Shaffof va tezkor — 5 bosqich, taxminan 1-2 hafta.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {hireSteps.map((step) => (
              <div key={step.step} className="relative rounded-2xl border border-white/6 bg-graphite p-6">
                <span className="font-mono text-3xl font-bold text-gold/30">{step.step}</span>
                <h3 className="mt-3 font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Madaniyat
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Kompaniya <span className="gradient-text">madaniyati</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {culturePoints.map((c) => (
              <div key={c.title} className="glass-panel rounded-2xl p-7 transition hover:-translate-y-1 hover:border-gold/25">
                <span className="text-3xl">{c.icon}</span>
                <h3 className="mt-4 font-semibold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture blocks */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <h2 className="text-2xl font-bold text-white">
            Har kuni <span className="gradient-text">qanday ishlaymiz?</span>
          </h2>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-gold/30 to-violet-premium/30 text-sm font-bold text-white">
                  {n}
                </span>
                <h3 className="font-semibold text-gold-light">
                  {['Kundalik stand-up', 'Haftalik demo', 'Sprint rejalash', 'Tech talk', 'Retrospektiva'][n - 1]}
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-slate-400">
                Biz ochiq muloqot, doimiy o&apos;rganish va jamoaviy ishga qadrlaymiz.
                Har bir xodim o&apos;z fikrini erkin bildira oladi. Code review jarayoni
                o&apos;rganish vositasi sifatida qurilgan, tanqid emas. Haftalik tech talk
                va internal workshoplar o&apos;tkazamiz. Har bir jamoa a&apos;zosi o&apos;z
                sohasida rivojlanishi uchun shaxsiy byudjet va vaqt ajratiladi, natijada
                har oyda yangi bilimlar va amaliyotlar jamoaga qaytadi.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Xodimlar fikri
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Xodimlarimiz <span className="gradient-text">nima deydi?</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="glass-panel rounded-2xl p-8 transition hover:border-gold/20">
                <div className="text-sm text-gold">⭐⭐⭐⭐⭐</div>
                <p className="mt-4 leading-relaxed text-slate-300">&ldquo;{t.text}&rdquo;</p>
                <footer className="mt-6 border-t border-white/6 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-gold">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-white">
            Ko&apos;p beriladigan <span className="gradient-text">savollar</span>
          </h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-white/6 bg-graphite open:border-gold/20">
                <summary className="cursor-pointer px-6 py-4 font-medium text-white transition group-open:text-gold-light">
                  {faq.q}
                </summary>
                <p className="border-t border-white/6 px-6 py-4 text-sm leading-relaxed text-slate-400">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight p-12 text-center">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Kelajakdagi <span className="gradient-text">jamoa a&apos;zosi</span> siz bo&apos;lasizmi?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Mos vakansiya topilmadimi? CVingizni qoldiring — kelajakdagi rollar uchun bog&apos;lanamiz.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact', { state: { service: 'Karyera so\'rovi' } })}
              className="cursor-pointer rounded-xl bg-gold px-8 py-3 text-sm font-semibold text-midnight transition hover:bg-gold-light"
            >
              CV yuborish
            </button>
            <Link
              to="/about"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition hover:border-gold/30"
            >
              Biz haqimizda
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
