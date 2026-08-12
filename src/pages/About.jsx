import { Link, useNavigate, useLocation } from 'react-router-dom';

const stats = [
  { value: '120+', label: 'Yakunlangan loyihalar' },
  { value: '85+', label: 'Doimiy mijozlar' },
  { value: '15', label: 'Davlatda xizmat' },
  { value: '98%', label: 'Vaqtida yetkazish' },
  { value: '45', label: 'Jamoa a\'zolari' },
  { value: '12', label: 'Yillik tajriba' },
];

const values = [
  {
    icon: '⚡',
    title: 'Tezlik va sifat',
    desc: 'Har bir sprintda ishlab chiqish tezligini sifatdan voz kechmasdan muvozanatlaymiz. Agile metodologiya va CI/CD pipeline orqali haftada yangilanishlar yetkazamiz.',
  },
  {
    icon: '🎯',
    title: 'Natijaga yo\'naltirilganlik',
    desc: 'Kod satrlari emas, biznes natijalari muhim. Har bir feature ROI va foydalanuvchi konversiyasiga qanday ta\'sir qilishini oldindan tahlil qilamiz.',
  },
  {
    icon: '🔒',
    title: 'Xavfsizlik birinchi o\'rinda',
    desc: 'OWASP standartlari, JWT autentifikatsiya, HTTPS, CSP va muntazam security audit — barcha loyihalarimizda majburiy talablar.',
  },
  {
    icon: '🤝',
    title: 'Shaffof hamkorlik',
    desc: 'Mijozlar har doim loyiha holatini real vaqtda ko\'radi. Haftalik hisobotlar, demo sessiyalar va ochiq komunikatsiya kanallari.',
  },
  {
    icon: '🌍',
    title: 'Global standartlar',
    desc: 'Xalqaro best practice\'larni mahalliy bozor talablariga moslashtiramiz. Accessibility (WCAG 2.1), i18n va responsive dizayn standart.',
  },
  {
    icon: '💡',
    title: 'Innovatsiya',
    desc: 'React 19, Vite 8, Tailwind 4 kabi eng so\'nggi texnologiyalarni doimiy o\'rganamiz va loyihalarga joriy etamiz.',
  },
];

const timeline = [
  { year: '2014', title: 'G\'oya tug\'ildi', desc: 'Bir necha dasturchi birgalikda kichik veb studiya g\'oyasini ishlab chiqdi.' },
  { year: '2015', title: 'Birinchi ofis', desc: 'Toshkent markazida 5 kishilik jamoa bilan rasmiy faoliyat boshlandi.' },
  { year: '2017', title: '10 ta loyiha', desc: 'Mahalliy bizneslar uchun e-commerce va korporativ saytlar yaratildi.' },
  { year: '2019', title: 'React ga o\'tish', desc: 'Barcha yangi loyihalar React SPA arxitekturasiga ko\'chirildi.' },
  { year: '2021', title: 'Router Dom Studio', desc: 'React Router mutaxassisligi bo\'yicha brend qayta ishlab chiqildi.' },
  { year: '2022', title: '50+ loyiha', desc: 'FinTech, EdTech va HealthTech sohalarida yirik loyihalar yakunlandi.' },
  { year: '2024', title: 'Xalqaro eksport', desc: 'AQSh, Germaniya va BAA mijozlari bilan hamkorlik boshlandi.' },
  { year: '2025', title: 'AI integratsiya', desc: 'Loyihalarga sun\'iy intellekt va avtomatlashtirish modullari qo\'shildi.' },
  { year: '2026', title: 'Premium demo', desc: 'React Router DOM v7 bilan to\'liq premium portfolio loyihasi ishga tushirildi.' },
];

const team = [
  { name: 'Aziz Karimov', role: 'CEO & Lead Developer', avatar: 'AK', exp: '12 yil', skills: ['React', 'Node.js', 'System Design'] },
  { name: 'Malika Tosheva', role: 'Creative Director', avatar: 'MT', exp: '10 yil', skills: ['UI/UX', 'Figma', 'Design Systems'] },
  { name: 'Jasur Rahimov', role: 'Senior Backend Engineer', avatar: 'JR', exp: '9 yil', skills: ['PostgreSQL', 'Redis', 'Docker'] },
  { name: 'Dilnoza Mirzaeva', role: 'Project Manager', avatar: 'DM', exp: '8 yil', skills: ['Agile', 'Scrum', 'Jira'] },
  { name: 'Bobur Nazarov', role: 'Frontend Architect', avatar: 'BN', exp: '7 yil', skills: ['TypeScript', 'Router', 'Testing'] },
  { name: 'Sevara Aliyeva', role: 'QA Lead', avatar: 'SA', exp: '6 yil', skills: ['Cypress', 'Jest', 'E2E'] },
  { name: 'Timur Ergashev', role: 'DevOps Engineer', avatar: 'TE', exp: '7 yil', skills: ['AWS', 'Kubernetes', 'CI/CD'] },
  { name: 'Nigora Rakhimova', role: 'Content Strategist', avatar: 'NR', exp: '5 yil', skills: ['SEO', 'Copywriting', 'Analytics'] },
];

const techStack = [
  { category: 'Frontend', items: ['React 19', 'React Router DOM', 'Vite', 'Tailwind CSS', 'TypeScript', 'Zustand'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST API'] },
  { category: 'DevOps', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS', 'Nginx', 'Linux'] },
  { category: 'Tools', items: ['Figma', 'Git', 'Jest', 'Cypress', 'Storybook', 'Notion'] },
];

const process = [
  { step: '01', title: 'Kashfiyot', desc: 'Mijoz ehtiyojlarini o\'rganamiz, raqobatchilarni tahlil qilamiz va texnik talablarni hujjatlashtiramiz.' },
  { step: '02', title: 'Dizayn', desc: 'Wireframe, prototip va UI kit yaratamiz. Foydalanuvchi testlari o\'tkazamiz.' },
  { step: '03', title: 'Ishlab chiqish', desc: 'Agile sprintlar, code review va avtomatik testlar bilan iterativ rivojlantirish.' },
  { step: '04', title: 'Test va deploy', desc: 'Staging muhitda to\'liq test, performance audit va production ga xavfsiz deploy.' },
  { step: '05', title: 'Qo\'llab-quvvatlash', desc: 'Monitoring, bug fix, yangi feature\'lar va doimiy texnik maslahat.' },
];

const testimonials = [
  { name: 'Sardor Tursunov', company: 'PayMe Uzbekistan', text: 'Router Dom jamoasi bizning mobil ilovamizning navigatsiya tizimini butunlay qayta qurdi. Foydalanuvchi qoniqishi 40% oshdi.' },
  { name: 'Elena Volkova', company: 'TechFlow Berlin', text: 'Professional approach from day one. They migrated our legacy app to React Router v6 in just 6 weeks without downtime.' },
  { name: 'Otabek Yusupov', company: 'Uzum Market', text: 'Murakkab e-commerce routing, filterlar va dinamik sahifalar — hammasi silliq ishlaydi. Tavsiya qilaman!' },
  { name: 'Fatima Al-Rashid', company: 'Dubai Digital Hub', text: 'Premium quality work with excellent communication. Our dashboard SPA handles 100k+ daily users flawlessly.' },
];

const awards = [
  'Best React Studio 2024 — Central Asia Tech Awards',
  'Top 10 Web Agencies — Clutch.co 2025',
  'Google Cloud Partner — Certified 2024',
  'AWS Select Partner — 2025',
  'GitHub Open Source Contributor — 2023-2026',
];

const offices = [
  { city: 'Toshkent', address: 'Mirzo Ulug\'bek, IT Park, 3-bino', phone: '+998 71 200 00 01' },
  { city: 'Samarqand', address: 'Registon ko\'chasi, 45-uy', phone: '+998 66 200 00 02' },
  { city: 'Berlin', address: 'Friedrichstraße 68, 10117', phone: '+49 30 200 00 03' },
];

const faqs = [
  { q: 'Studiya qachon tashkil etilgan?', a: 'Rasmiy faoliyat 2015-yilda boshlangan, lekin jamoamiz 2014-yildan beri birgalikda ishlaydi.' },
  { q: 'Qaysi sohalarda tajribangiz bor?', a: 'FinTech, E-commerce, EdTech, HealthTech, SaaS va korporativ portal sohalarida 120+ loyiha.' },
  { q: 'Loyiha qancha vaqt oladi?', a: 'Oddiy landing 2-3 hafta, o\'rta SPA 1-3 oy, katta platforma 3-6 oy. Aniq muddat briefingdan keyin.' },
  { q: 'Remote ishlay olasizmi?', a: 'Ha, butun dunyo bo\'ylab remote va hybrid formatda ishlaymiz. Vaqt zonasi mos keladi.' },
  { q: 'Router DOM ni nega tanlaysiz?', a: 'SPA navigatsiyasi uchun eng barqaror va keng qo\'llaniladigan yechim. Nested routes, lazy loading va type-safe routing.' },
  { q: 'Kafolat berasizmi?', a: 'Har bir loyiha uchun 6 oylik bepul texnik qo\'llab-quvvatlash va bug fix kafolati.' },
];

export default function About() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-linear-to-b from-violet-premium/8 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-violet-premium/30 bg-violet-premium/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Biz haqimizda
            </span>
            <span className="rounded-full border border-white/8 bg-white/4 px-3 py-1 font-mono text-xs text-slate-500">
              useLocation: {location.pathname}
            </span>
          </div>
          <h1 className="mt-6 max-w-5xl text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Biz —{' '}
            <span className="gradient-text">Router Dom</span>
            <br />
            Premium Web Studio
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-400 sm:text-xl">
            2014-yildan beri O&apos;zbekiston va dunyo bo&apos;ylab zamonaviy veb ilovalar yaratamiz.
            React Router DOM — bizning asosiy qurolimiz. Har bir loyihada tez navigatsiya,
            silliq foydalanuvchi tajribasi va premium dark dizayn standartlarini ta&apos;minlaymiz.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('/portfolio')}
              className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.03] hover:shadow-xl hover:shadow-gold/30"
            >
              Loyihalarimiz
            </button>
            <Link
              to="/careers"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold/40"
            >
              Karyera
            </Link>
            <Link
              to="/blog"
              className="rounded-xl border border-violet-premium/30 bg-violet-premium/10 px-8 py-3.5 text-sm font-semibold text-violet-glow transition hover:bg-violet-premium/20"
            >
              Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel glow-border rounded-2xl p-6 text-center transition hover:-translate-y-1"
            >
              <p className="text-3xl font-bold text-gold-light">{stat.value}</p>
              <p className="mt-2 text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Story */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Kompaniya <span className="gradient-text">tarixi</span>
              </h2>
              <div className="mt-8 space-y-6 text-slate-400 leading-relaxed">
                <p>
                  Router Dom Premium Studio 2014-yilda bir guruh ishtiyoqli dasturchilar tomonidan
                  tashkil etilgan. Dastlab kichik veb-saytlar va landing page&apos;lar yaratardik,
                  lekin tez orada React ekosistemiga o&apos;tib, SPA ilovalar mutaxassisligiga
                  yo&apos;naltirdik.
                </p>
                <p>
                  2019-yilda React Router v5 ga o&apos;tish biznesimizning burilish nuqtasi bo&apos;ldi.
                  Mijozlar tez, sahifa qayta yuklanmasdan ishlaydigan ilovalarni talab qila boshladi
                  va biz bu sohada yetakchi studiyaga aylandik.
                </p>
                <p>
                  Bugungi kunda 45 nafardan ortiq mutaxassis, 3 ta ofis va 15 ta davlatda faol
                  mijozlar bilan ishlaymiz. Har yili 20+ yangi loyiha yakunlaymiz va doimiy
                  o&apos;sish sur&apos;atini saqlaymiz.
                </p>
              </div>
            </div>
            <div className="glass-panel glow-border rounded-3xl p-10">
              <h3 className="text-xl font-bold text-white">Vazifamiz</h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                Har bir biznesga zamonaviy, tez va chiroyli veb ilovalar orqali raqamli
                transformatsiyani yo&apos;l ochish. React Router DOM yordamida foydalanuvchilar
                uchun intuitiv navigatsiya tajribasini yaratish.
              </p>
              <h3 className="mt-8 text-xl font-bold text-white">Ko&apos;rgazmamiz</h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                2030-yilga kelib Markaziy Osiyodagi eng yirik React Router mutaxassislari
                studiyasi bo&apos;lish. 500+ loyiha, 200+ jamoa a&apos;zosi va global brend
                tan olinishi.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Innovatsiya', 'Sifat', 'Tezlik', 'Ishonch'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gold/20 bg-gold/10 px-4 py-1.5 text-sm text-gold-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Asosiy qadriyatlar</h2>
            <p className="mt-4 text-slate-400">Har bir qaror va loyiha ushbu tamoyillar asosida quriladi</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass-panel group rounded-2xl p-8 transition hover:-translate-y-1 hover:border-gold/20"
              >
                <span className="text-4xl">{value.icon}</span>
                <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-gold-light">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
            Rivojlanish <span className="gradient-text">xronologiyasi</span>
          </h2>
          <p className="mt-4 text-center text-slate-400">2014-yildan bugungi kungacha</p>
          <div className="mt-16 space-y-0">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`flex gap-6 pb-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className="hidden w-1/2 lg:block" />
                <div className="relative flex w-full gap-6 lg:w-1/2">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-gold/30 to-violet-premium/30 text-sm font-bold text-white">
                      {item.year}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="mt-2 w-px flex-1 bg-linear-to-b from-gold/40 to-transparent" />
                    )}
                  </div>
                  <div className="glass-panel flex-1 rounded-2xl p-6">
                    <h3 className="font-semibold text-gold-light">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ish jarayonimiz</h2>
          <p className="mt-4 max-w-2xl text-slate-400">
            Har bir loyiha 5 bosqichdan o&apos;tadi — shaffof va bashorat qilinadigan natija bilan
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {process.map((item) => (
              <div key={item.step} className="relative rounded-2xl border border-white/6 bg-graphite p-6">
                <span className="text-4xl font-bold text-gold/30">{item.step}</span>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Bizning jamoa</h2>
              <p className="mt-3 text-slate-400">45+ mutaxassis — 8 nafar yetakchi ko&apos;rsatilgan</p>
            </div>
            <Link
              to="/careers"
              className="text-sm font-medium text-gold transition hover:text-gold-light"
            >
              Jamoaga qo&apos;shiling →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="glass-panel group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-gold/20"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-gold/30 to-violet-premium/30 text-lg font-bold text-white">
                  {member.avatar}
                </div>
                <h3 className="mt-4 font-semibold text-white">{member.name}</h3>
                <p className="text-sm text-gold">{member.role}</p>
                <p className="mt-1 text-xs text-slate-500">{member.exp} tajriba</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-white">Texnologiyalar</h2>
          <p className="mt-4 text-center text-slate-400">Loyihalarimizda qo&apos;llanadigan stack</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.map((group) => (
              <div key={group.category} className="glass-panel rounded-2xl p-6">
                <h3 className="font-semibold text-violet-glow">{group.category}</h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-white">Mijozlar fikri</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="glass-panel glow-border rounded-2xl p-8"
              >
                <p className="leading-relaxed text-slate-300">&ldquo;{t.text}&rdquo;</p>
                <footer className="mt-6 border-t border-white/6 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-gold">{t.company}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel glow-border rounded-3xl p-10 lg:p-14">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Mukofotlar va sertifikatlar</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {awards.map((award) => (
                <li key={award} className="flex items-start gap-3 text-slate-400">
                  <span className="mt-0.5 text-gold">🏆</span>
                  {award}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-white">Ofislarimiz</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <div key={office.city} className="rounded-2xl border border-white/6 bg-graphite p-8">
                <h3 className="text-xl font-semibold text-gold-light">{office.city}</h3>
                <p className="mt-3 text-sm text-slate-400">{office.address}</p>
                <p className="mt-2 text-sm text-slate-500">{office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-white">Tez-tez beriladigan savollar</h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-white/6 bg-graphite open:border-gold/20"
                open={i === 0}
              >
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
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-graphite via-slate-dark to-violet-premium/10 p-10 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  Loyihangizni biz bilan boshlang
                </h3>
                <p className="mt-3 max-w-xl text-slate-400">
                  Bepul maslahat uchun bog&apos;laning. useNavigate hook orqali tez o&apos;tish mumkin.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="cursor-pointer rounded-xl bg-gold px-8 py-3.5 text-sm font-semibold text-midnight transition hover:bg-gold-light"
                >
                  Bog&apos;lanish
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="cursor-pointer rounded-xl border border-white/10 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold/30"
                >
                  Xizmatlar
                </button>
                <Link
                  to="/portfolio"
                  className="rounded-xl border border-violet-premium/30 bg-violet-premium/10 px-8 py-3.5 text-sm font-semibold text-violet-glow transition hover:bg-violet-premium/20"
                >
                  Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
