import { Link, useNavigate } from 'react-router-dom';

const features = [
  {
    title: 'Routes & Route',
    desc: 'Marshrutlar tuzilmasini markazlashtirilgan Routes komponenti orqali boshqaring.',
    icon: '🛤️',
  },
  {
    title: 'NavLink',
    desc: 'Faol sahifani avtomatik ajratib ko\'rsatadigan navigatsiya havolalari.',
    icon: '🔗',
  },
  {
    title: 'useNavigate',
    desc: 'Dasturiy ravishda sahifalar orasida o\'tish va redirect qilish.',
    icon: '🧭',
  },
  {
    title: 'useLocation',
    desc: 'Joriy URL, pathname va query parametrlarini real vaqtda kuzatish.',
    icon: '📍',
  },
];

const stats = [
  { value: '50+', label: 'Loyihalar' },
  { value: '99%', label: 'Mijoz qoniqishi' },
  { value: '24/7', label: 'Qo\'llab-quvvatlash' },
  { value: '5 yil', label: 'Tajriba' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up">
      <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
            React Router DOM v7
          </span>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">Premium</span>{' '}
            <span className="text-white">Web Navigatsiya</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Link, NavLink, Routes, Route, useLocation va useNavigate hooklarini
            zamonaviy dark premium dizaynda o&apos;rganing.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition-all hover:scale-[1.03] hover:shadow-xl hover:shadow-gold/30"
            >
              Xizmatlarni ko&apos;rish
            </button>
            <Link
              to="/about"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-gold/40 hover:bg-gold/5"
            >
              Batafsil ma&apos;lumot
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel glow-border rounded-2xl p-6 text-center transition-transform hover:-translate-y-1"
            >
              <p className="text-3xl font-bold text-gold-light">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Router Hooklari
            </h2>
            <p className="mt-3 text-slate-400">
              Har bir komponent professional loyihalarda qanday ishlatilishini ko&apos;ring
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass-panel group rounded-2xl p-8 transition-all hover:border-gold/20 hover:shadow-lg hover:shadow-gold/5"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-gold-light">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel glow-border overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-14">
                <h2 className="text-3xl font-bold text-white">
                  Dynamic Routing
                </h2>
                <p className="mt-4 leading-relaxed text-slate-400">
                  <code className="rounded bg-white/5 px-2 py-0.5 text-gold-light">/services/:id</code>{' '}
                  kabi dinamik marshrutlar orqali har bir xizmat uchun alohida sahifa yarating.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/services/web-dev')}
                  className="mt-8 cursor-pointer rounded-xl border border-violet-premium/40 bg-violet-premium/10 px-6 py-3 text-sm font-medium text-violet-glow transition hover:bg-violet-premium/20"
                >
                  Misol: Web Development →
                </button>
              </div>
              <div className="flex items-center justify-center bg-linear-to-br from-violet-premium/20 to-gold/10 p-10">
                <pre className="overflow-x-auto rounded-xl bg-midnight/80 p-6 text-left text-sm leading-relaxed text-slate-300">
{`<Route path="services/:id"
  element={<ServiceDetail />}
/>`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white">
            Loyihangizni boshlang
          </h2>
          <p className="mt-4 text-slate-400">
            Biz bilan bog&apos;laning va zamonaviy SPA yechimlarini birgalikda yarating.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block rounded-xl bg-linear-to-r from-violet-premium to-violet-glow px-8 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.03] hover:shadow-xl hover:shadow-violet-premium/30"
          >
            Bog&apos;lanish
          </Link>
        </div>
      </section>
    </div>
  );
}
