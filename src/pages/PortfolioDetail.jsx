import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { projects } from './Portfolio';

const timelineSteps = [
  { phase: 'Kashfiyot', dur: '2 hafta', desc: 'Maqsadlar, auditoriya va texnik talablar tahlil qilindi.' },
  { phase: 'Dizayn', dur: '3 hafta', desc: 'Interaktiv prototip va design system yaratildi, test o\'tkazildi.' },
  { phase: 'Ishlab chiqish', dur: '8 hafta', desc: 'Agile sprintlar, haftalik demo va code review jarayonlari.' },
  { phase: 'Test va deploy', dur: '2 hafta', desc: 'E2E testlar, performance audit va production ga joylashtirish.' },
  { phase: 'Qo\'llab-quvvatlash', dur: '6 oy', desc: 'Monitoring, bug fix va yangi funksiyalar qo\'shish.' },
];

const metrics = [
  { label: 'Sahifa yuklanishi', before: '6.2s', after: '0.9s' },
  { label: 'Konversiya', before: '1.8%', after: '4.6%' },
  { label: 'Xatolar soni', before: '312/oy', after: '24/oy' },
  { label: 'Lighthouse', before: '58', after: '97' },
];

const galleryItems = [
  { label: 'Bosh sahifa (Home)', desc: 'Hero, stats va CTA bo\'limlari' },
  { label: 'Katalog (Listing)', desc: 'Filterlar, qidiruv va dinamik ro\'yxat' },
  { label: 'Batafsil sahifa (Detail)', desc: 'useParams bilan dinamik kontent' },
  { label: 'Dashboard', desc: 'Nested layout va grafiklar' },
  { label: 'Profil', desc: 'Protected route va auth oqimi' },
  { label: 'Chiqim (Checkout)', desc: 'To\'lov va redirect oqimi' },
];

export default function PortfolioDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Loyiha topilmadi</h1>
        <p className="mt-4 font-mono text-slate-400">{location.pathname}</p>
        <button
          type="button"
          onClick={() => navigate('/portfolio')}
          className="mt-8 cursor-pointer rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-midnight"
        >
          Portfolioga qaytish
        </button>
      </div>
    );
  }

  const others = projects.filter((p) => p.id !== id).slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 flex cursor-pointer items-center gap-2 text-sm text-slate-400 hover:text-gold"
          >
            ← Orqaga
          </button>

          <div className={`rounded-3xl bg-linear-to-br ${project.color} p-12 lg:p-20`}>
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/90">
              {project.category} · {project.year}
            </span>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">{project.desc}</p>
            <div className="mt-6 text-sm text-slate-300">
              Mijoz: <span className="font-semibold text-white">{project.client}</span>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="glass-panel rounded-2xl p-8 lg:col-span-2">
              <h2 className="text-xl font-bold text-white">Loyiha haqida</h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                Bu loyiha React Router DOM yordamida qurilgan. Foydalanuvchilar sahifalar
                orasida tez va silliq o&apos;tishadi. Dynamic routing, nested layouts va
                protected routes qo&apos;llangan. Performance optimizatsiyasi natijasida
                Lighthouse score 95+ ga erishildi.
              </p>
              <p className="mt-4 leading-relaxed text-slate-400">
                Jamoa 4 oy davomida ishlab chiqdi. 12 ta sprint, 200+ commit va
                50+ code review sessiyasi o&apos;tkazildi. Mijoz bilan haftalik demo
                uchrashuvlari o&apos;tkazildi.
              </p>
              <div className="mt-6 rounded-xl bg-midnight/60 p-4 font-mono text-xs text-slate-500">
                useParams id: <span className="text-gold">{id}</span>
              </div>

              <h3 className="mt-8 text-lg font-bold text-white">Vazifa (Challenge)</h3>
              <p className="mt-3 leading-relaxed text-slate-400">
                Mijozning eski tizimi har sahifa o&apos;tishda to&apos;liq qayta yuklanar,
                yuklanish vaqti 6 soniyadan oshar va xotira oqishi (memory leak) muammosi mavjud
                edi. Ushbu muammolarni bartaraf etish, dinamik kontentni real vaqtda yangilash
                va mobil foydalanuvchilar uchun ham birdek sifatli tajriba ta&apos;minlash kerak edi.
              </p>

              <h3 className="mt-8 text-lg font-bold text-white">Yechim (Solution)</h3>
              <p className="mt-3 leading-relaxed text-slate-400">
                React Router DOM v7 ga to&apos;liq migratsiya qilindi: code splitting orqali
                har bir sahifa faqat kerak bo&apos;lganda yuklanadi, lazy loading bilan
                og&apos;ir modullar kechiktirildi, nested layouts yordamida takroriy UI
                elementlari bitta joyda jamlandi. Scroll restoration va error boundaries
                qo&apos;shildi. Natijada sahifa yuklanishi 6.2 soniyadan 0.9 soniyaga tushdi.
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-8">
              <h3 className="font-semibold text-white">Texnologiyalar</h3>
              <ul className="mt-4 space-y-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="text-gold">▸</span> {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-white/6 bg-graphite p-4">
                <p className="text-xs text-slate-500">To&apos;liq stack</p>
                <p className="mt-1 text-sm text-slate-300">
                  React 19 · React Router v7 · Vite · Tailwind 4 · REST API
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact', { state: { service: project.title } })}
                className="mt-8 w-full cursor-pointer rounded-xl bg-gold py-3 text-sm font-semibold text-midnight"
              >
                O&apos;xshash loyiha buyurtma qilish
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Natijalar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              O&apos;zgarish <span className="gradient-text">metrikalari</span>
            </h2>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-graphite/40">
            <div className="grid grid-cols-3 border-b border-white/10 bg-graphite/80 p-6 text-sm font-bold text-white">
              <div className="text-slate-300">Ko&apos;rsatkich</div>
              <div className="text-rose-400">Avvalgi</div>
              <div className="text-emerald-400">Keyingi</div>
            </div>
            <div className="divide-y divide-white/5">
              {metrics.map((m) => (
                <div key={m.label} className="grid grid-cols-3 p-6 text-sm">
                  <div className="font-semibold text-white">{m.label}</div>
                  <div className="text-rose-400">✗ {m.before}</div>
                  <div className="text-emerald-400">✓ {m.after}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Sahifa <span className="gradient-text">galereyasi</span></h2>
          <p className="mt-3 text-slate-400">
            Loyiha ichidagi asosiy sahifalar va marshrutlar tuzilishi.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, i) => (
              <div
                key={item.label}
                className={`group overflow-hidden rounded-2xl border border-white/6 bg-linear-to-br ${project.color} p-8 transition hover:-translate-y-1 hover:border-gold/30`}
              >
                <span className="font-mono text-xs text-white/60">/{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-white group-hover:text-gold-light">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Loyiha <span className="gradient-text">xronologiyasi</span></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {timelineSteps.map((step, i) => (
              <div key={step.phase} className="relative rounded-2xl border border-white/6 bg-graphite p-6">
                <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-light">
                  {step.phase} · {step.dur}
                </span>
                <h3 className="mt-4 font-semibold text-white">0{i + 1}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight p-10 text-center sm:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {project.title} kabi natijaga <span className="gradient-text">erishmoqchimisiz?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Sizning loyihangizga ham shu darajadagi e&apos;tibor va professional yondashuv.
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact', { state: { service: project.title } })}
              className="mt-8 cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
            >
              O&apos;xshash loyiha buyurtma qilish →
            </button>
          </div>
        </div>
      </section>

      {/* Other projects */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-bold text-white">Boshqa loyihalar</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p.id}
                to={`/portfolio/${p.id}`}
                className="glass-panel rounded-xl p-6 transition hover:border-gold/30"
              >
                <p className="text-xs text-slate-500">{p.category}</p>
                <h3 className="mt-1 font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-xs text-slate-400 line-clamp-2">{p.result}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
