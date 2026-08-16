import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { servicesList } from './Services';

const featureTemplates = {
  'web-dev': [
    'React 19 + Vite tezkor build tizimi',
    'React Router DOM v7 dinamik marshrutlar',
    'Tailwind CSS 4 premium dizayn',
    'Code splitting va lazy loading',
    'SEO optimallashtirilgan meta teglar',
  ],
  'ui-design': [
    'Figma interaktiv prototip',
    'Dark premium dizayn tizimi',
    'Design tokens va komponent kutubxonasi',
    'Mobile-first responsive layout',
    'Foydalanuvchi testi va iteratsiya',
  ],
  'mobile-app': [
    'React Native cross-platform ilova',
    'REST / GraphQL API integratsiyasi',
    'Push-bildirishnoma tizimi',
    'Offline rejim va cache strategiyasi',
    'App Store / Google Play deploy',
  ],
  consulting: [
    'Arxitektura auditi va hisobot',
    'Migratsiya yo\'l xaritasi',
    'Code review va best practices',
    'Performance tekshiruvi',
    'Xavfsizlik audit (OWASP)',
  ],
  seo: [
    'Texnik SEO auditi',
    'Meta tag va Open Graph optimizatsiyasi',
    'SSR / SSG strategiyasi',
    'Page speed optimizatsiyasi',
    'Sitemap va structured data',
  ],
  support: [
    '24/7 monitoring va alertlar',
    'Uptime 99.9% kafolati',
    'Tezkor bug fix (4 soat ichida)',
    'Muntazam dastur yangilanishlari',
    'Oylik hisobotlar',
  ],
};

const deliverablesTemplates = {
  'web-dev': ['To\'liq SPA manba kodi', 'Git repository va hujjatlar', 'Deploy konfiguratsiyasi', 'Foydalanuvchi qo\'llanmasi'],
  'ui-design': ['Figma manba fayllari', 'UI kit va design tokens', 'Interaktiv prototip', 'Stil qo\'llanmasi'],
  'mobile-app': ['Mobil ilova (iOS + Android)', 'API hujjatlari', 'Admin panel', 'Store akkauntlari sozlamalari'],
  consulting: ['Audit hisoboti', 'Migratsiya rejasi', 'Tavsiyalar ro\'yxati', 'Kod namunalari'],
  seo: ['SEO audit hisoboti', 'Optimallashtirilgan meta teglar', 'SSR konfiguratsiyasi', 'O\'sish tahlili'],
  support: ['Monitoring dashboard', 'Oylik hisobotlar', 'Aloqa kanali', 'SLA shartnomasi'],
};

const processSteps = [
  { step: '01', title: 'Brief va tahlil', desc: 'Xizmat talablari, texnik topshiriq va muddatlarni kelishib olamiz.' },
  { step: '02', title: 'Loyihalash', desc: 'Arxitektura, dizayn va texnologiya stackini aniqlaymiz.' },
  { step: '03', title: 'Ishlab chiqish', desc: 'Agile sprintlar bilan iterativ rivojlantirish va muntazam demo.' },
  { step: '04', title: 'Test va sifat', desc: 'Funksional, performance va xavfsizlik testlarini o\'tkazamiz.' },
  { step: '05', title: 'Topshirish', desc: 'Deploy, hujjatlar va 6 oylik qo\'llab-quvvatlash kafolati.' },
];

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const service = servicesList.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold text-white">Xizmat topilmadi</h1>
        <p className="mt-4 text-slate-400">
          <code className="text-gold">{location.pathname}</code> mavjud emas
        </p>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="mt-8 cursor-pointer rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-midnight"
        >
          Xizmatlarga qaytish
        </button>
      </div>
    );
  }

  const related = servicesList.filter((s) => s.id !== id).slice(0, 3);
  const features = featureTemplates[service.id] || featureTemplates['web-dev'];
  const deliverables = deliverablesTemplates[service.id] || deliverablesTemplates['web-dev'];

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 flex cursor-pointer items-center gap-2 text-sm text-slate-400 transition hover:text-gold"
          >
            ← Orqaga (useNavigate -1)
          </button>

          <div className="glass-panel glow-border rounded-3xl p-10 lg:p-14">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-violet-premium/20 px-3 py-1 text-xs font-medium text-violet-glow">
                  useParams: {id}
                </span>
                <h1 className="mt-4 text-4xl font-bold text-white">{service.title}</h1>
                <p className="mt-4 max-w-2xl text-lg text-slate-400">{service.desc}</p>
              </div>
              <p className="text-3xl font-bold text-gold">{service.price}</p>
            </div>

            <div className="mt-8 rounded-xl bg-midnight/60 p-4 font-mono text-sm text-slate-400">
              useLocation pathname: <span className="text-gold-light">{location.pathname}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold/20 bg-gold/10 px-4 py-1.5 text-sm text-gold-light"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('/contact', { state: { service: service.title } })}
              className="mt-10 cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
            >
              Buyurtma berish
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Xususiyatlar
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Nima <span className="gradient-text">kiradi?</span>
              </h2>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((feature, i) => (
              <div key={feature} className="glass-panel rounded-2xl p-6 transition hover:-translate-y-1 hover:border-gold/25">
                <span className="font-mono text-2xl font-bold text-gold/40">0{i + 1}</span>
                <p className="mt-3 text-sm font-medium text-white">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel rounded-3xl p-10">
            <h2 className="text-2xl font-bold text-white">Loyiha <span className="gradient-text">yetkazib beriladiganlari</span></h2>
            <p className="mt-3 text-slate-400">
              Xizmat yakunida mijozga topshiriladigan barcha artefaktlar.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {deliverables.map((d) => (
                <div key={d} className="flex items-start gap-3 rounded-xl border border-white/6 bg-graphite p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs text-gold">✓</span>
                  <p className="text-sm text-slate-300">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Jarayon
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Xizmat <span className="gradient-text">bosqichlari</span>
            </h2>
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

      {/* Detail blocks */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-gold/30 to-violet-premium/30 text-sm font-bold text-white">
                  {n}
                </span>
                <h3 className="text-lg font-semibold text-white">
                  {service.title} — amaliy bosqich {n}
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-slate-400">
                Bu bo&apos;lim sahifaning chuqur scroll qilinishini ko&apos;rsatish uchun qo&apos;shilgan.
                Dynamic route parametrlari, useParams va useLocation hooklari birgalikda
                ishlaydi. Har bir xizmat o&apos;z identifikatori bilan alohida sahifada ochiladi
                va {service.title} xizmatida biz mijoz bilan har bosqichda yaqin hamkorlik
                qilamiz: muntazam demo sessiyalar, ochiq hisobotlar va ikki tomonlama aloqa.
                Natijada mijoz har doim loyiha holatidan to&apos;liq xabardor bo&apos;ladi va
                yakuniy mahsulot aynan kutganidan ham yuqori sifatda topshiriladi.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Boshlang\'ich tahlil', 'Arxitektura', 'Dizayn', 'Dasturlash', 'Test', 'Deploy'].map((tag, i) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs ${
                      i < n
                        ? 'border border-gold/20 bg-gold/10 text-gold-light'
                        : 'border border-white/8 bg-white/4 text-slate-500'
                    }`}
                  >
                    {i < n ? '✓' : '○'} {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight p-10 text-center sm:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
            <h2 className="text-3xl font-bold text-white">
              {service.title} xizmatiga <span className="gradient-text">buyurtma bering</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Bugun buyurtma qilsangiz, bepul texnik maslahat va 10% chegirma oling.
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact', { state: { service: service.title } })}
              className="mt-8 cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
            >
              Buyurtma berish →
            </button>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Boshqa xizmatlar</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="glass-panel rounded-xl p-6 transition hover:border-gold/30"
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-gold">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
