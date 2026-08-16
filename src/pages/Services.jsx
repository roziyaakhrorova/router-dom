import { Link, useNavigate } from 'react-router-dom';

export const servicesList = [
  {
    id: 'web-dev',
    title: 'Web Development',
    price: '5 000 000 so\'m',
    desc: 'React, Vite va Tailwind bilan zamonaviy SPA ilovalar.',
    tags: ['React', 'Router', 'Tailwind'],
    icon: '💻',
  },
  {
    id: 'ui-design',
    title: 'UI/UX Design',
    price: '3 500 000 so\'m',
    desc: 'Premium dark tema va foydalanuvchi tajribasi dizayni.',
    tags: ['Figma', 'Prototip', 'Design System'],
    icon: '🎨',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App',
    price: '8 000 000 so\'m',
    desc: 'Cross-platform mobil ilovalar va API integratsiyasi.',
    tags: ['React Native', 'API', 'Push'],
    icon: '📱',
  },
  {
    id: 'consulting',
    title: 'Router Consulting',
    price: '1 500 000 so\'m',
    desc: 'React Router arxitekturasi va migratsiya maslahati.',
    tags: ['Audit', 'Migration', 'Best Practices'],
    icon: '🧭',
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    price: '2 000 000 so\'m',
    desc: 'SPA uchun SSR va meta tag optimizatsiyasi.',
    tags: ['SSR', 'Meta', 'Performance'],
    icon: '📈',
  },
  {
    id: 'support',
    title: '24/7 Support',
    price: '1 000 000 so\'m/oy',
    desc: 'Doimiy texnik qo\'llab-quvvatlash va monitoring.',
    tags: ['Monitoring', 'Fix', 'Updates'],
    icon: '🛡️',
  },
];

const stats = [
  { value: '120+', label: 'Yakunlangan xizmatlar' },
  { value: '98%', label: 'Mijozlar qoniqishi' },
  { value: '24/7', label: 'Texnik yordam' },
  { value: '3x', label: 'Tezroq yetkazish' },
  { value: '15+', label: 'Davlatda mijozlar' },
  { value: '5 yil', label: 'Kafolat & qo\'llab-quvvatlash' },
];

const processSteps = [
  {
    step: '01',
    title: 'Talablar tahlili',
    desc: 'Mijoz ehtiyojlarini chuqur o\'rganamiz, maqsadlarni aniqlaymiz va texnik topshiriq (TOR) tuzamiz. Bu bosqichda loyiha byudjeti va muddati kelishiladi.',
    icon: '🔍',
  },
  {
    step: '02',
    title: 'Arxitektura loyihasi',
    desc: 'React Router daraxti, komponent strukturasi, data model va API interfeyslari loyihalashtiriladi. Har bir route va dinamik endpoint aniq belgilanadi.',
    icon: '🗺️',
  },
  {
    step: '03',
    title: 'Dizayn prototipi',
    desc: 'Figma da interaktiv prototip yaratiladi. Foydalanuvchi oqimlari test qilinadi va mijoz tasdig\'idan so\'ng ishlab chiqish boshlanadi.',
    icon: '🎨',
  },
  {
    step: '04',
    title: 'Dasturlash va test',
    desc: 'Agile sprintlar asosida kod yoziladi. Har bir bosqichda unit, integration va E2E testlar o\'tkaziladi, code review qilinadi.',
    icon: '⚙️',
  },
  {
    step: '05',
    title: 'Deploy va monitoring',
    desc: 'Loyiha production muhitga xavfsiz joylashtiriladi, performance va uptime monitoring o\'rnatiladi, mijozga hujjatlar topshiriladi.',
    icon: '🚀',
  },
];

const guarantees = [
  { icon: '⏱️', title: 'Muddat kafolati', desc: 'Kelishilgan muddatda yetkazmasak, loyiha qiymatining 10% gacha chegirma beramiz.' },
  { icon: '🛡️', title: 'Sifat kafolati', desc: 'Har bir xizmat Lighthouse 95+ va OWASP standartlariga mosligi tekshiriladi.' },
  { icon: '🤝', title: 'Xavfsiz to\'lov', desc: 'Ish 50/50 sxemada: 50% avans, 50% loyiha qabul qilingandan keyin.' },
  { icon: '💬', title: 'Bepul konsultatsiya', desc: 'Har bir xizmat uchun 30 daqiqalik bepul dastlabki maslahat va audit.' },
];

const testimonials = [
  {
    name: 'Akmal Sultonov',
    company: 'Zamon Digital',
    role: 'Direktor',
    text: 'Web Development xizmatini buyurtma qildik. Natijada saytimiz yuklanish tezligi 3 baravar oshdi va mijozlar konversiyasi 45% ga ko\'tarildi. Jamoa mutlaqo professional.',
  },
  {
    name: 'Gulnora Karimova',
    company: 'Leila Beauty',
    role: 'Marketing Head',
    text: 'UI/UX dizayn bo\'yicha yordam so\'radik. Yangi dizayn bilan brendimiz butunlay yangi darajaga chiqdi. Mobil ilovamiz app store da eng ko\'p yuklab olinadiganlar orasida.',
  },
  {
    name: 'Rustam Bekov',
    company: 'FinEdge',
    role: 'CTO',
    text: 'Router Consulting xizmati orqali eski arxitekturamizni React Router v7 ga migratsiya qildik. Uch oy ichida xatolar soni 80% kamaydi.',
  },
];

const faqs = [
  {
    q: 'Xizmat narxlari qanday shakllanadi?',
    a: 'Har bir loyiha individual hisoblanadi. Narx sahifalar soni, murakkablik darajasi, integratsiyalar va muddatga bog\'liq. Dastlabki taxminiy narx bepul maslahatda aytiladi.',
  },
  {
    q: 'Loyiha qancha vaqt oladi?',
    a: 'Oddiy landing page 2-3 hafta, o\'rta darajadagi SPA 1-2 oy, yirik platforma 3-6 oy davom etadi. Aniq muddat TOR tuzilgach ma\'lum bo\'ladi.',
  },
  {
    q: 'Xizmatni sotib olgandan keyin qo\'llab-quvvatlash bo\'ladimi?',
    a: 'Ha, har bir loyiha uchun 6 oylik bepul texnik qo\'llab-quvvatlash kafolat beriladi. Keyinchalik ixtiyoriy Support xizmatiga o\'tish mumkin.',
  },
  {
    q: 'To\'lov qanday amalga oshiriladi?',
    a: 'Ish 50/50 sxemada amalga oshiriladi. 50% loyiha boshlanishidan oldin, qolgan 50% loyiha qabul qilingandan keyin to\'lanadi. Bank o\'tkazmasi yoki naqd to\'lov mumkin.',
  },
  {
    q: 'Yangi g\'oya bo\'lsa, qayerdan boshlash kerak?',
    a: 'Aloqa sahifasida arizangizni qoldiring yoki bepul konsultatsiya band qiling. 24 soat ichida bog\'lanamiz va keyingi qadamlarni kelishib olamiz.',
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 pt-24 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Xizmatlar
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Bizning <span className="gradient-text">xizmatlar</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            Har bir xizmat uchun alohida sahifa —{' '}
            <code className="text-gold-light">Link</code> komponenti orqali
            dinamik marshrutga o&apos;ting.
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

      {/* Services grid */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="glass-panel group flex flex-col rounded-2xl p-8 transition-all hover:-translate-y-1 hover:border-gold/25 hover:shadow-xl hover:shadow-gold/5"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{service.icon}</span>
                <span className="rounded-lg bg-violet-premium/20 px-2 py-1 text-xs text-violet-glow">
                  →
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white group-hover:text-gold-light">
                {service.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                {service.desc}
              </p>
              <p className="mt-4 text-lg font-bold text-gold">{service.price}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                <span className="text-slate-500">Batafsil</span>
                <span className="font-semibold text-gold transition-transform group-hover:translate-x-1">
                  Ko&apos;rish →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Link */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Texnologiya
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">Nima uchun <span className="gradient-text">Link</span>?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              React Router&apos;dagi Link komponenti sahifalar orasidagi o&apos;tishni
              to&apos;liq boshqaradi.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: 'SPA navigatsiya', text: 'Sahifa qayta yuklanmaydi, tez o\'tish. Foydalanuvchi ekranni hech qachon oq holatda ko\'rmaydi.' },
              { title: 'SEO friendly', text: 'To\'g\'ri href atributlari bilan. Search engine\'lar havolani oddiy anchor kabi ko\'radi.' },
              { title: 'Accessibility', text: 'Klaviatura va screen reader qo\'llab-quvvatlash. Keyboard focus va aria atributlari standart.' },
              { title: 'Preloading', text: 'Route darajasida komponentlarni oldindan yuklab, keyingi sahifani instant ochadi.' },
              { title: 'State saqlash', text: 'Scroll pozitsiyasi va komponent state\'lari o\'tish davomida saqlanib qoladi.' },
              { title: 'Type-safe', text: 'TypeScript bilan to\'liq tip xavfsizligi. Xato route yozish kompilyatsiyada aniqlanadi.' },
            ].map((item) => (
              <div key={item.title} className="glass-panel rounded-xl p-6 transition hover:border-gold/20">
                <h3 className="font-semibold text-gold-light">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Jarayon
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Xizmat qanday <span className="gradient-text">yetkaziladi?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Buyurtmadan yakuniy topshirishgacha bo&apos;lgan 5 bosqichli shaffof jarayon.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="glass-panel relative flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-gold/25"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{step.icon}</span>
                    <span className="font-mono text-xl font-bold text-gold/40">{step.step}</span>
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel glow-border rounded-3xl p-10 lg:p-14">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Nima uchun <span className="gradient-text">bizni tanlaysiz?</span>
            </h2>
            <p className="mt-3 text-slate-400">
              Har bir xizmatda beriladigan kafolatlar va afzalliklar.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {guarantees.map((g) => (
                <div key={g.title} className="rounded-2xl border border-white/6 bg-graphite p-6">
                  <span className="text-3xl">{g.icon}</span>
                  <h3 className="mt-3 font-semibold text-white">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Mijozlar fikri
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Mijozlarimiz <span className="gradient-text">nima deydi?</span>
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

      {/* FAQ */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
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
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-premium/15 blur-3xl" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Qaysi xizmat <span className="gradient-text">sizga mos?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Bepul maslahat oling — mutaxassislarimiz 24 soat ichida siz bilan bog&apos;lanadi
              va eng mos xizmatni tavsiya qiladi.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
              >
                Bepul konsultatsiya →
              </button>
              <Link
                to="/portfolio"
                className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold/30"
              >
                Portfolioni ko&apos;rish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
