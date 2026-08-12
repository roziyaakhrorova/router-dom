import { Link } from 'react-router-dom';

export const projects = [
  {
    id: 'payme-app',
    title: 'PayMe Mobile Dashboard',
    category: 'FinTech',
    year: '2025',
    desc: 'React Router bilan murakkab nested navigation va real-time tranzaksiya sahifalari.',
    tags: ['React', 'Router v7', 'Tailwind'],
    color: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    id: 'uzum-market',
    title: 'Uzum Market SPA',
    category: 'E-commerce',
    year: '2024',
    desc: '1000+ mahsulot sahifasi, filterlar va dinamik katalog marshrutlari.',
    tags: ['Vite', 'Dynamic Routes', 'SEO'],
    color: 'from-violet-premium/20 to-purple-500/10',
  },
  {
    id: 'edtech-platform',
    title: 'EduPro Learning Platform',
    category: 'EdTech',
    year: '2024',
    desc: 'Kurslar, darslar va testlar uchun chuqur nested routing tizimi.',
    tags: ['Nested Routes', 'Protected', 'Auth'],
    color: 'from-gold/20 to-amber-500/10',
  },
  {
    id: 'health-portal',
    title: 'MedLine Health Portal',
    category: 'HealthTech',
    year: '2023',
    desc: 'Bemor kabineti, uchrashuvlar va tibbiy tarix sahifalari.',
    tags: ['HIPAA', 'Router', 'API'],
    color: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    id: 'saas-analytics',
    title: 'DataPulse Analytics',
    category: 'SaaS',
    year: '2025',
    desc: 'Dashboard, hisobotlar va sozlamalar uchun modular routing.',
    tags: ['TypeScript', 'Lazy Load', 'Charts'],
    color: 'from-rose-500/20 to-pink-500/10',
  },
  {
    id: 'corporate-cms',
    title: 'Global Corp CMS',
    category: 'Enterprise',
    year: '2023',
    desc: 'Ko\'p tilli korporativ portal 50+ sahifa bilan.',
    tags: ['i18n', 'CMS', 'SSR'],
    color: 'from-slate-500/20 to-zinc-500/10',
  },
  {
    id: 'booking-system',
    title: 'TravelBook Reservation',
    category: 'Travel',
    year: '2024',
    desc: 'Bron qilish, to\'lov va profil boshqaruvi oqimlari.',
    tags: ['Stripe', 'Router', 'Maps'],
    color: 'from-orange-500/20 to-yellow-500/10',
  },
  {
    id: 'crypto-wallet',
    title: 'CryptoVault Wallet',
    category: 'Blockchain',
    year: '2025',
    desc: 'Hamyon, swap va staking sahifalari xavfsiz navigatsiya bilan.',
    tags: ['Web3', 'Security', 'SPA'],
    color: 'from-indigo-500/20 to-violet-500/10',
  },
];

export default function Portfolio() {
  return (
    <div className="animate-fade-up">
      <section className="px-4 py-24 sm:px-6 lg:px-8">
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

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/portfolio/${project.id}`}
              className="group glass-panel overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-gold/25"
            >
              <div className={`h-48 bg-linear-to-br ${project.color} p-8`}>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                  {project.category}
                </span>
                <h2 className="mt-4 text-2xl font-bold text-white group-hover:text-gold-light">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{project.year}</p>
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
                <span className="mt-6 inline-block text-sm font-medium text-gold">
                  Batafsil ko&apos;rish →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <h3 className="text-lg font-semibold text-white">Loyiha yondashuvimiz #{n}</h3>
              <p className="mt-3 leading-relaxed text-slate-400">
                Har bir loyihada React Router DOM ning eng yaxshi amaliyotlarini qo&apos;llaymiz:
                code splitting, lazy loading, error boundaries va scroll restoration.
                Mijozlar bilan yaqin hamkorlikda ishlaymiz va har bosqichda demo taqdim etamiz.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
