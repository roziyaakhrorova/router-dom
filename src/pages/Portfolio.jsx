import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const projects = [
  {
    id: 'payme-app',
    title: 'PayMe Mobile Dashboard',
    category: 'FinTech',
    year: '2025',
    desc: 'React Router bilan murakkab nested navigation va real-time tranzaksiya sahifalari.',
    tags: ['React', 'Router v7', 'Tailwind'],
    color: 'from-emerald-500/20 to-teal-500/10',
    client: 'PayMe Uzbekistan',
    result: 'Tranzaksiya qayta ishlash tezligi 40% oshdi, foydalanuvchi qoniqishi 4.9/5.',
  },
  {
    id: 'uzum-market',
    title: 'Uzum Market SPA',
    category: 'E-commerce',
    year: '2024',
    desc: '1000+ mahsulot sahifasi, filterlar va dinamik katalog marshrutlari.',
    tags: ['Vite', 'Dynamic Routes', 'SEO'],
    color: 'from-violet-premium/20 to-purple-500/10',
    client: 'Uzum Market',
    result: 'Savdo konversiyasi 28% ga oshdi, sahifa yuklanishi 1.2s ga tushdi.',
  },
  {
    id: 'edtech-platform',
    title: 'EduPro Learning Platform',
    category: 'EdTech',
    year: '2024',
    desc: 'Kurslar, darslar va testlar uchun chuqur nested routing tizimi.',
    tags: ['Nested Routes', 'Protected', 'Auth'],
    color: 'from-gold/20 to-amber-500/10',
    client: 'EduPro Academy',
    result: '50 000+ faol talaba, o\'quv jarayoni 100% raqamlashtirildi.',
  },
  {
    id: 'health-portal',
    title: 'MedLine Health Portal',
    category: 'HealthTech',
    year: '2023',
    desc: 'Bemor kabineti, uchrashuvlar va tibbiy tarix sahifalari.',
    tags: ['HIPAA', 'Router', 'API'],
    color: 'from-blue-500/20 to-cyan-500/10',
    client: 'MedLine Clinic',
    result: 'Uchrashuv band qilish jarayoni 3 baravar tezlashdi.',
  },
  {
    id: 'saas-analytics',
    title: 'DataPulse Analytics',
    category: 'SaaS',
    year: '2025',
    desc: 'Dashboard, hisobotlar va sozlamalar uchun modular routing.',
    tags: ['TypeScript', 'Lazy Load', 'Charts'],
    color: 'from-rose-500/20 to-pink-500/10',
    client: 'DataPulse GmbH',
    result: '10 000+ kompaniya foydalanmoqda, churn 15% ga kamaydi.',
  },
  {
    id: 'corporate-cms',
    title: 'Global Corp CMS',
    category: 'Enterprise',
    year: '2023',
    desc: 'Ko\'p tilli korporativ portal 50+ sahifa bilan.',
    tags: ['i18n', 'CMS', 'SSR'],
    color: 'from-slate-500/20 to-zinc-500/10',
    client: 'GlobalCorp Holding',
    result: '6 til, 50+ sahifa, markaziy boshqaruv paneli.',
  },
  {
    id: 'booking-system',
    title: 'TravelBook Reservation',
    category: 'Travel',
    year: '2024',
    desc: 'Bron qilish, to\'lov va profil boshqaruvi oqimlari.',
    tags: ['Stripe', 'Router', 'Maps'],
    color: 'from-orange-500/20 to-yellow-500/10',
    client: 'TravelBook',
    result: 'Oylik bronlar 12 000+ ga yetdi, to\'lov muvaffaqiyati 99.2%.',
  },
  {
    id: 'crypto-wallet',
    title: 'CryptoVault Wallet',
    category: 'Blockchain',
    year: '2025',
    desc: 'Hamyon, swap va staking sahifalari xavfsiz navigatsiya bilan.',
    tags: ['Web3', 'Security', 'SPA'],
    color: 'from-indigo-500/20 to-violet-500/10',
    client: 'CryptoVault',
    result: '500 000+ foydalanuvchi, SOC 2 sertifikati.',
  },
];

const stats = [
  { value: '120+', label: 'Yakunlangan loyihalar' },
  { value: '85+', label: 'Doimiy mijozlar' },
  { value: '15', label: 'Davlatda xizmat' },
  { value: '99.9%', label: 'Uptime kafolati' },
  { value: '95+', label: 'O\'rtacha Lighthouse' },
  { value: '3x', label: 'Tezroq yetkazish' },
];

const categories = ['Hammasi', 'FinTech', 'E-commerce', 'EdTech', 'HealthTech', 'SaaS', 'Enterprise', 'Travel', 'Blockchain'];

const processSteps = [
  { step: '01', title: 'Kashfiyot', desc: 'Biznes maqsadlar, auditoriya va muvaffaqiyat mezonlarini aniqlaymiz.' },
  { step: '02', title: 'Strategiya', desc: 'Arxitektura, texnologiya va UX strategiyasini loyihalashtiramiz.' },
  { step: '03', title: 'Dizayn', desc: 'Premium dark UI, prototiplar va design system yaratamiz.' },
  { step: '04', title: 'Ishlab chiqish', desc: 'Agile sprintlar bilan to\'liq funksional mahsulot quriladi.' },
  { step: '05', title: 'O\'lchash', desc: 'KPI monitoring, optimizatsiya va doimiy takomillashtirish.' },
];

const testimonials = [
  {
    name: 'Sardor Tursunov',
    role: 'Head of Engineering',
    company: 'PayMe Uzbekistan',
    text: 'PayMe dashboard loyihasi bizning eng murakkab tizimimiz edi. Router Dom jamoasi uni nafaqat qayta qurdi, balki tezlikni 40% oshirdi. Professional ish!',
  },
  {
    name: 'Elena Volkova',
    role: 'Product Lead',
    company: 'TechFlow Berlin',
    text: 'DataPulse Analytics platformasini ular bilan qurdik. TypeScript, lazy loading va modular arxitektura — hammasi eng yuqori darajada.',
  },
  {
    name: 'Otabek Yusupov',
    role: 'Tech Lead',
    company: 'Uzum Market',
    text: 'Minglab mahsulot sahifalari, dinamik filterlar va tezkor qidiruv. Uzum Market SPA bugungi kunda millionlab ziyoratchilarga xizmat qiladi.',
  },
];

export default function Portfolio() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Hammasi');

  const filtered =
    activeCategory === 'Hammasi'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 pt-24 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Portfolio</span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Bizning <span className="gradient-text">loyihalar</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            Har bir loyiha alohida sahifada — Link komponenti orqali batafsil ma&apos;lumot oling.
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

      {/* Filters */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-slate-500">Kategoriya:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all ${
                  activeCategory === cat
                    ? 'bg-gold text-midnight font-bold shadow-md shadow-gold/30'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/portfolio/${project.id}`}
              className="group glass-panel overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-gold/25 hover:shadow-xl"
            >
              <div className={`h-56 bg-linear-to-br ${project.color} p-8`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    {project.category}
                  </span>
                  <span className="text-xs text-slate-400">{project.year}</span>
                </div>
                <h2 className="mt-6 text-2xl font-bold text-white group-hover:text-gold-light">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-slate-300">{project.client}</p>
              </div>
              <div className="p-8">
                <p className="text-slate-400">{project.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/8 px-3 py-1 text-xs text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                  <span className="text-slate-500">Natija: <span className="text-gold-light">{project.result}</span></span>
                  <span className="font-medium text-gold">Batafsil →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Jarayon
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Loyiha qanday <span className="gradient-text">quriladi?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              G&apos;oyadan natijagacha — har bir loyiha shu 5 bosqichdan o&apos;tadi.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {processSteps.map((step) => (
              <div key={step.step} className="relative rounded-2xl border border-white/6 bg-graphite p-6">
                <span className="font-mono text-3xl font-bold text-gold/30">{step.step}</span>
                <h3 className="mt-3 font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach blocks */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Yondashuv
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Bizning <span className="gradient-text">tamoyillarimiz</span>
            </h2>
          </div>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-gold/30 to-violet-premium/30 text-sm font-bold text-white">
                  {n}
                </span>
                <h3 className="text-lg font-semibold text-white">
                  {[
                    'Foydalanuvchi markazda',
                    'Ma\'lumotga asoslangan qarorlar',
                    'Tezkor iteratsiyalar',
                    'Shaffof hisobotlar',
                    'Doimiy takomillashtirish',
                  ][n - 1]}
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-slate-400">
                Har bir loyihada React Router DOM ning eng yaxshi amaliyotlarini qo&apos;llaymiz:
                code splitting, lazy loading, error boundaries va scroll restoration.
                Mijozlar bilan yaqin hamkorlikda ishlaymiz va har bosqichda demo taqdim etamiz.
                Har bir bosqich yakunida mijozga hisobot va keyingi qadamlar taqdim qilinadi,
                shunda loyiha holati doimo shaffof bo&apos;ladi.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Hamkorlar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Hamkorlarimiz <span className="gradient-text">fikri</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="glass-panel rounded-2xl p-8 transition hover:border-gold/20">
                <div className="text-sm text-gold">⭐⭐⭐⭐⭐</div>
                <p className="mt-4 leading-relaxed text-slate-300">&ldquo;{t.text}&rdquo;</p>
                <footer className="mt-6 border-t border-white/6 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-gold">{t.role} · {t.company}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-premium/15 blur-3xl" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Sizning loyihangiz <span className="gradient-text">navbatdagi muvaffaqiyat</span> bo&apos;lsin
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Portfolio&apos;dagi kabi natijalarni olish uchun bugun loyihangiz haqida yozing.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
              >
                Loyiha muhokamasi →
              </button>
              <Link
                to="/services"
                className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold/30"
              >
                Xizmatlarni ko&apos;rish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
