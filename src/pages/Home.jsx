import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { servicesList } from './Services';
import { projects } from './Portfolio';
import { posts } from './Blog';

const routerFeatures = [
  {
    title: 'Routes & Route',
    desc: 'Barcha sahifalar va marshrutlar ierarxiyasini deklarativ tarzda bir joyda boshqaring.',
    icon: '🛤️',
    badge: 'Core API',
    highlight: '<Routes> + <Route />',
  },
  {
    title: 'Dynamic Routing & useParams',
    desc: 'URL dagi dinamik identifikatorlar (:id, :slug) orqali yuzlab sahifalarni bitta shablon bilan yarating.',
    icon: '⚡',
    badge: 'Dynamic Params',
    highlight: 'const { id } = useParams()',
  },
  {
    title: 'Nested Routes & <Outlet />',
    desc: 'Ko\'p pog\'onali layoutlar, boshqaruv panellari va tab navigatsiyalarini oson yarating.',
    icon: '📦',
    badge: 'Layout Architecture',
    highlight: '<Outlet /> rendering',
  },
  {
    title: 'NavLink & Active State',
    desc: 'Foydalanuvchi qaysi sahifada ekanligini avtomatik aniqlab, faol havolalarni chiroyli ajratib ko\'rsatadi.',
    icon: '🔗',
    badge: 'Active Links',
    highlight: 'isActive => styles',
  },
  {
    title: 'useNavigate & Redirects',
    desc: 'Form yuborilganda yoki tugma bosilganda dasturiy ravishda boshqa sahifaga silliq o\'tkazing.',
    icon: '🧭',
    badge: 'Navigation Hook',
    highlight: 'navigate("/path", { state })',
  },
  {
    title: 'useLocation & Query Params',
    desc: 'Joriy pathname, query string (?filter=react) va state obyektini real vaqtda kuzatib boring.',
    icon: '📍',
    badge: 'Location Hook',
    highlight: 'location.pathname / .search',
  },
  {
    title: 'Lazy Loading & Suspense',
    desc: 'Sahifalarni faqat foydalanuvchi ochganda yuklab, dastlabki ochilish tezligini 3 baravarga oshiring.',
    icon: '🚀',
    badge: 'Performance',
    highlight: 'React.lazy(() => import())',
  },
  {
    title: 'Error Boundaries & 404',
    desc: 'Mavjud bo\'lmagan URL yoki xatoliklar yuz berganda chiroyli fallback sahifalarini taqdim eting.',
    icon: '🛡️',
    badge: 'Error Handling',
    highlight: '<Route path="*" element={<NotFound />} />',
  },
];

const stats = [
  { value: '120+', label: 'Tugallangan SPA Loyihalar', detail: 'FinTech, E-commerce, SaaS' },
  { value: '99.9%', label: 'Ishonchlilik & Uptime', detail: 'Zero downtime navigatsiya' },
  { value: '<50ms', label: 'Sahifa o\'tish tezligi', detail: 'Instant SPA renderlash' },
  { value: '15+', label: 'Davlatda faol mijozlar', detail: 'O\'zbekiston, AQSh, BAA, Germaniya' },
  { value: '45+', label: 'Jamoa mutaxassislari', detail: 'Frontend & UI/UX masterlari' },
  { value: '100%', label: 'Type-Safe & Clean Code', detail: 'Zamonaviy React 19 standartlari' },
];

const interactiveSimRoutes = [
  {
    path: '/',
    title: 'Bosh sahifa',
    matchedRoute: '<Route path="/" element={<Home />} />',
    hookOutput: 'useLocation() -> { pathname: "/" }',
    content: 'Bosh sahifa vitrinasi yuklandi. Barcha asosiy servislar va metrikalar faol.',
  },
  {
    path: '/services/web-dev',
    title: 'Xizmat: Web Development',
    matchedRoute: '<Route path="services/:id" element={<ServiceDetail />} />',
    hookOutput: 'useParams() -> { id: "web-dev" } | useLocation() -> { pathname: "/services/web-dev" }',
    content: 'Dinamik xizmat sahifasi ochildi. Parametr avtomatik tarzda URL dan o\'qildi.',
  },
  {
    path: '/portfolio/payme-app',
    title: 'Loyiha: PayMe Dashboard',
    matchedRoute: '<Route path="portfolio/:id" element={<PortfolioDetail />} />',
    hookOutput: 'useParams() -> { id: "payme-app" } | useLocation() -> { pathname: "/portfolio/payme-app" }',
    content: 'FinTech mobil dashboard keysi ko\'rsatilmoqda. Nested grafiklar va tranzaksiyalar tayyor.',
  },
  {
    path: '/blog/react-router-v7-yangiliklari',
    title: 'Blog: React Router v7',
    matchedRoute: '<Route path="blog/:slug" element={<BlogPost />} />',
    hookOutput: 'useParams() -> { slug: "react-router-v7-yangiliklari" }',
    content: 'React Router v7 ning data routerlari va yangi imkoniyatlari haqidagi qo\'llanma yuklandi.',
  },
  {
    path: '/contact?service=ui-design',
    title: 'Aloqa: UI/UX Buyurtmasi',
    matchedRoute: '<Route path="contact" element={<Contact />} />',
    hookOutput: 'useLocation() -> { pathname: "/contact", search: "?service=ui-design" }',
    content: 'Query parametrlar orqali forma avtomatik tarzda "UI/UX Design" xizmatini tanladi.',
  },
];

const codeSnippets = [
  {
    id: 'app',
    title: 'Markaziy Router (App.jsx)',
    lang: 'jsx',
    code: `import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services/:id" element={<ServiceDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}`,
  },
  {
    id: 'dynamic',
    title: 'useParams Hook (ServiceDetail.jsx)',
    lang: 'jsx',
    code: `import { useParams, useNavigate } from 'react-router-dom';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Tanlangan xizmat: {id}</h1>
      <button onClick={() => navigate('/contact', { state: { from: id } })}>
        Buyurtma berish
      </button>
    </div>
  );
}`,
  },
  {
    id: 'outlet',
    title: 'Nested Layout (<Outlet />)',
    lang: 'jsx',
    code: `import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen bg-midnight">
      <Navbar />
      <main className="container mx-auto">
        {/* Har bir sahifa shu yerga render bo'ladi */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}`,
  },
  {
    id: 'navlink',
    title: 'NavLink & Active State',
    lang: 'jsx',
    code: `import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <NavLink
        to="/services"
        className={({ isActive }) =>
          isActive ? 'text-gold font-bold' : 'text-slate-400'
        }
      >
        Xizmatlar
      </NavLink>
    </nav>
  );
}`,
  },
];

const workSteps = [
  {
    step: '01',
    title: 'Arxitektura & Marshrutlash Daraxti',
    desc: 'Loyiha ehtiyojlariga mos keluvchi Routes ierarxiyasi, URL tuzilishi, nested layoutlar va dinamik endpointlarni loyihalashtiramiz.',
    icon: '🗺️',
  },
  {
    step: '02',
    title: 'UI/UX Prototip & Dizayn Tizimi',
    desc: 'Figma orqali dark premium uslubdagi interaktiv prototiplar va moslashuvchan dizayn tizimini (Design System) yaratamiz.',
    icon: '🎨',
  },
  {
    step: '03',
    title: 'SPA & Komponentlar Dasturlash',
    desc: 'React 19, React Router DOM va zamonaviy kutubxonalar yordamida tezkor, toza va modulli kod yozamiz.',
    icon: '💻',
  },
  {
    step: '04',
    title: 'Optimallashtirish & Xavfsizlik Auditi',
    desc: 'Code splitting, lazy loading, OWASP xavfsizlik tekshiruvi va Lighthouse 95+ ko\'rsatkichlariga erishish.',
    icon: '⚡',
  },
  {
    step: '05',
    title: 'Deploy & 24/7 Monitoring',
    desc: 'CI/CD quvurlari orqali Vercel yoki Cloud infratuzilmaga joylashtirish va uzluksiz texnik qo\'llab-quvvatlash.',
    icon: '🚀',
  },
];

const comparisonData = [
  {
    feature: 'Sahifa yuklanishi',
    spa: '0 soniya (Faqat ma\'lumot almashadi, sahifa o\'chib yonmaydi)',
    traditional: 'Har bosqichda to\'liq sahifa qayta yuklanadi (Oq ekran paydo bo\'ladi)',
  },
  {
    feature: 'Foydalanuvchi tajribasi (UX)',
    spa: 'Mobil ilovadek tez, silliq o\'tishlar va animatsiyalar',
    traditional: 'Kutish va sekin reaksiyalar',
  },
  {
    feature: 'Serverga yuklama',
    spa: 'Kam (Faqat JSON API so\'rovlari uzatiladi)',
    traditional: 'Yuqori (Har gal to\'liq HTML generatsiya qilinadi)',
  },
  {
    feature: 'State Boshqaruvi',
    spa: 'O\'tishlar davomida foydalanuvchi ma\'lumotlari xotirada saqlanadi',
    traditional: 'Har safar state yo\'qoladi yoki murakkab cookie/session kerak',
  },
  {
    feature: 'Dinamik URL lar',
    spa: 'React Router bilan bir zumda parametrlarni o\'zlashtirish',
    traditional: 'Server routing va qayta yuklash talab qilinadi',
  },
];

const faqs = [
  {
    question: 'React Router DOM nima va u nima uchun kerak?',
    answer:
      'React Router DOM — bu React dasturlarida Single Page Application (SPA) navigatsiyasini ta\'minlovchi standart kutubxonadir. U sahifani butunlay qayta yuklamasdan (reloading qilmasdan) URL o\'zgarishiga qarab kerakli komponentlarni bir zumda ekranga chiqaradi.',
  },
  {
    question: 'React Router v7 da qanday muhim yangiliklar bor?',
    answer:
      'React Router v7 da data loaders, actions, type-safe routing, yaxshilangan SSR qo\'llab-quvvatlash, avtomatik scroll restoration va tezkor kompilyatsiya kabi yirik yangiliklar mavjud. Bu loyihalarning ishlash tezligini va arxitektura qulayligini sezilarli darajada oshiradi.',
  },
  {
    question: 'SPA ilovalarida SEO muammosi qanday hal qilinadi?',
    answer:
      'Zamonaviy SPA larda dinamik meta teglari (react-helmet-async), SSR (Server-Side Rendering) yoki SSG (Static Site Generation), to\'g\'ri semantik HTML va Open Graph teglari orqali qidiruv tizimlari (Google, Yandex) uchun 100% moslik ta\'minlanadi.',
  },
  {
    question: 'Dynamic Route (:id) va Nested Route (<Outlet />) farqi nimada?',
    answer:
      'Dynamic Route URL dagi o\'zgaruvchan qiymatlarni (masalan, /services/web-dev yoki /blog/post-1) tutib olib, bitta shablon sahifaga uzatadi. Nested Route esa umumiy layout (masalan Navbar va Sidebar) ichida faqat ichki kontentni <Outlet /> orqali almashtirish imkonini beradi.',
  },
  {
    question: 'useNavigate va Link qachon ishlatiladi?',
    answer:
      '<Link> komponenti foydalanuvchi bosishi mumkin bo\'lgan standart havolalar va menyular uchun (SEO ga yaxshi) ishlatiladi. useNavigate hooki esa hodisalar (masalan, login qilgandan keyin, to\'lov yakunlangach yoki taymer tugagach) dasturiy ravishda sahifani o\'zgartirish uchun ishlatiladi.',
  },
  {
    question: 'Biz bilan loyiha boshlash jarayoni qanday kechadi?',
    answer:
      'Aloqa sahifasi yoki buyurtma tugmasi orqali o\'z g\'oyangizni qoldirasiz. Biz 24 soat ichida siz bilan bog\'lanib, texnik topshiriq (TOR) tuzamiz, smeta va muddatlarni kelishib, Agile sprintlar asosida loyihani boshlaymiz.',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [activeSimIndex, setActiveSimIndex] = useState(0);
  const [activeCodeTab, setActiveCodeTab] = useState('app');
  const [openFaq, setOpenFaq] = useState(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const currentSim = interactiveSimRoutes[activeSimIndex];
  const currentCode = codeSnippets.find((c) => c.id === activeCodeTab) || codeSnippets[0];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(currentCode.code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="animate-fade-up">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden px-4 pt-20 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-gold animate-ping" />
            <span>React Router DOM v7 & React 19 Engine</span>
          </div>

          <h1 className="mx-auto mt-8 max-w-5xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">Premium Web Navigatsiya</span>
            <br />
            <span className="text-white">& Kuchli SPA Arxitekturasi</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Link, NavLink, Routes, Route, Dynamic useParams va useNavigate hooklari bilan
            foydalanuvchilarga sahifa qayta yuklanmasdan ishlaydigan eng tezkor, zamonaviy va
            silliq interfeyslarni taqdim eting.
          </p>

          {/* Quick interactive pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {['<Routes />', '<Route path=":id" />', '<Outlet />', 'useNavigate()', 'useParams()', 'useLocation()', '<NavLink />'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gold-light"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          {/* Action buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-4 text-base font-semibold text-midnight shadow-lg shadow-gold/25 transition-all hover:scale-[1.03] hover:shadow-xl hover:shadow-gold/40"
            >
              Xizmatlarni ko&apos;rish →
            </button>
            <Link
              to="/portfolio"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:border-gold/40 hover:bg-gold/10"
            >
              Portfolioni ko&apos;rish
            </Link>
            <a
              href="#interactive-demo"
              className="rounded-xl border border-violet-premium/40 bg-violet-premium/15 px-6 py-4 text-base font-semibold text-violet-glow transition-all hover:bg-violet-premium/25"
            >
              ⚡ Jonli Dastur Simulyatori
            </a>
          </div>
        </div>
      </section>

      {/* 2. STATS & METRICS GRID */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel glow-border group rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/10"
            >
              <p className="text-3xl font-extrabold text-gold-light group-hover:scale-105 transition-transform">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE LIVE ROUTER SIMULATOR / PLAYGROUND */}
      <section id="interactive-demo" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Interaktiv Tajriba
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              React Router <span className="gradient-text">Jonli Simulyatori</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Quyidagi marshrutlarni bosing va React Router DOM qanday qilib URL, parametrlar va
              komponentlarni bir zumda yangilashini real vaqtda ko&apos;ring.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-obsidian/90 shadow-2xl backdrop-blur-xl">
            {/* Mock browser header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-graphite/80 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full bg-red-500/80" />
                <span className="h-3.5 w-3.5 rounded-full bg-amber-500/80" />
                <span className="h-3.5 w-3.5 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-medium text-slate-400">React Router v7 Playground</span>
              </div>

              {/* Mock Address Bar */}
              <div className="flex flex-1 max-w-xl items-center rounded-xl border border-white/10 bg-midnight px-4 py-2 text-xs font-mono text-slate-300">
                <span className="text-slate-500 mr-2">https://routerdom.uz</span>
                <span className="text-gold font-semibold">{currentSim.path}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-400 font-semibold">
                  Status: 200 OK
                </span>
              </div>
            </div>

            {/* Route Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 bg-midnight/60 p-4">
              {interactiveSimRoutes.map((sim, index) => (
                <button
                  key={sim.path}
                  type="button"
                  onClick={() => setActiveSimIndex(index)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-all ${
                    activeSimIndex === index
                      ? 'bg-gold text-midnight font-bold shadow-md shadow-gold/30 scale-102'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {sim.title} ({sim.path})
                </button>
              ))}
            </div>

            {/* Simulated Route Inspection Body */}
            <div className="grid gap-6 p-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-graphite/40 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">Mos tushgan Route (Match)</h3>
                    <span className="rounded-md bg-violet-premium/20 px-2.5 py-1 text-xs text-violet-glow font-mono">
                      Matched Pattern
                    </span>
                  </div>
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-midnight p-4 font-mono text-xs text-gold-light">
                    {currentSim.matchedRoute}
                  </pre>
                </div>

                <div className="rounded-2xl border border-white/10 bg-graphite/40 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">Faol Hook Natijalari (Active Hooks)</h3>
                    <span className="rounded-md bg-gold/15 px-2.5 py-1 text-xs text-gold font-mono">
                      Hook Execution
                    </span>
                  </div>
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-midnight p-4 font-mono text-xs text-slate-300">
                    {currentSim.hookOutput}
                  </pre>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-gold/20 bg-linear-to-br from-midnight via-graphite to-midnight p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-gold">
                    <span className="text-xl">✨</span>
                    <h4 className="font-bold text-white">Simulyatsiya qilingan komponent</h4>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {currentSim.content}
                  </p>
                  <div className="mt-6 rounded-xl border border-white/5 bg-midnight/80 p-4 text-xs text-slate-400">
                    <p className="font-semibold text-white">SPA Afzalligi:</p>
                    <p className="mt-1">
                      Sahifa butunlay yangilanmasdan (0ms re-render), faqat ichki komponent
                      almashtirildi.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(currentSim.path.split('?')[0])}
                    className="cursor-pointer rounded-xl bg-gold px-4 py-2 text-xs font-bold text-midnight transition hover:bg-gold-light"
                  >
                    Haqiqiy sahifani ochish →
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSimIndex((prev) => (prev + 1) % interactiveSimRoutes.length)}
                    className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300 transition hover:bg-white/10"
                  >
                    Keyingi marshrut ↻
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE ROUTER FEATURES & ARCHITECTURE (8 CARDS) */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Texnologiyalar & Hooklar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              React Router <span className="gradient-text">Ekotizimi</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Har bir vosita yirik, murakkab va yuqori yuklamali veb ilovalarda qanday yordam beradi?
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {routerFeatures.map((feat) => (
              <div
                key={feat.title}
                className="glass-panel group relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{feat.icon}</span>
                    <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-gold-light transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-6 rounded-lg bg-midnight/80 p-2.5 font-mono text-xs text-slate-300 border border-white/5">
                  <span className="text-gold">code: </span>
                  {feat.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIVE CODE BLUEPRINTS & BEST PRACTICES */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Kod namunalari
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Toza kod va <span className="gradient-text">Standartlar</span>
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Biz har bir loyihada eng so&apos;nggi React 19 va React Router DOM v7
                qoidalariga amal qilamiz. Kodimiz modulli, tushunarli va kengaytiriluvchan qilib
                tuziladi.
              </p>

              <div className="mt-8 space-y-3">
                {codeSnippets.map((snippet) => (
                  <button
                    key={snippet.id}
                    type="button"
                    onClick={() => setActiveCodeTab(snippet.id)}
                    className={`w-full cursor-pointer rounded-xl p-4 text-left transition-all ${
                      activeCodeTab === snippet.id
                        ? 'border border-gold/40 bg-gold/10 text-white shadow-md shadow-gold/10'
                        : 'border border-white/5 bg-graphite/40 text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{snippet.title}</span>
                      <span className="font-mono text-xs text-gold-light">.{snippet.lang}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-graphite px-6 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-xs text-slate-400">{currentCode.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="cursor-pointer rounded-lg bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copiedSnippet ? '✓ Nusxalandi!' : 'Kodni nusxalash'}
                  </button>
                </div>
                <pre className="overflow-x-auto p-6 font-mono text-xs leading-relaxed text-slate-300">
                  <code>{currentCode.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED SERVICES PREVIEW */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Bizning Takliflar
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Ommabop <span className="gradient-text">Xizmatlarimiz</span>
              </h2>
              <p className="mt-2 text-slate-400">
                Har bir xizmat uchun to&apos;liq dinamik sahifa va individual yondashuv.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-gold-light"
            >
              Barcha xizmatlarni ko&apos;rish ({servicesList.length} ta) →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.slice(0, 3).map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="glass-panel group flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-violet-premium/20 px-3 py-1 font-mono text-xs text-violet-glow">
                      /services/{service.id}
                    </span>
                    <span className="text-lg text-gold transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white group-hover:text-gold-light transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Narxi</span>
                  <span className="text-xl font-bold text-gold">{service.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURED PORTFOLIO / CASE STUDIES */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
                Muvaffaqiyat Tarixlari
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Tanlangan <span className="gradient-text">Keyslar & Loyihalar</span>
              </h2>
              <p className="mt-2 text-slate-400">
                React Router DOM yordamida yaratilgan real production platformalar.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-gold-light"
            >
              Barcha loyihalar ({projects.length} ta) →
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {projects.slice(0, 4).map((proj) => (
              <Link
                key={proj.id}
                to={`/portfolio/${proj.id}`}
                className="group glass-panel overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-xl"
              >
                <div className={`bg-linear-to-br ${proj.color} p-8`}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {proj.category}
                    </span>
                    <span className="text-xs text-slate-300">{proj.year}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white group-hover:text-gold-light transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 line-clamp-2">{proj.desc}</p>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-midnight px-3 py-1 text-xs text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between text-sm font-semibold text-gold">
                    <span>Keysni ko&apos;rish</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMPARISON: SPA vs TRADITIONAL MULTI-PAGE */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Nega aynan SPA?
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              React SPA va <span className="gradient-text">Eski Saytlar Farqi</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Nima uchun yirik korxonalar va startaplar React Router arxitekturasini tanlaydi?
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-graphite/40 backdrop-blur-xl">
            <div className="grid grid-cols-12 border-b border-white/10 bg-graphite/80 p-6 text-sm font-bold text-white">
              <div className="col-span-4 sm:col-span-3">Xususiyat</div>
              <div className="col-span-4 sm:col-span-5 text-gold-light">
                ✨ React SPA (React Router DOM)
              </div>
              <div className="col-span-4 sm:col-span-4 text-slate-400">
                🏛️ An&apos;anaviy Multi-Page (MPA)
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {comparisonData.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 p-6 text-sm transition hover:bg-white/2"
                >
                  <div className="col-span-4 sm:col-span-3 font-semibold text-white">
                    {row.feature}
                  </div>
                  <div className="col-span-4 sm:col-span-5 text-slate-200 pr-4 leading-relaxed">
                    <span className="text-emerald-400 mr-1.5">✓</span>
                    {row.spa}
                  </div>
                  <div className="col-span-4 sm:col-span-4 text-slate-400 leading-relaxed">
                    <span className="text-rose-400 mr-1.5">✗</span>
                    {row.traditional}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. WORK PROCESS & 5-STEP LIFECYCLE */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Bosqichlar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Loyiha ustida <span className="gradient-text">Qanday Ishlaymiz?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              G&apos;oyadan to to&apos;liq ishga tushirishgacha bo&apos;lgan aniq va shaffof 5 qadam.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {workSteps.map((step) => (
              <div
                key={step.step}
                className="glass-panel group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{step.icon}</span>
                    <span className="font-mono text-2xl font-extrabold text-gold/40 group-hover:text-gold transition-colors">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-gold-light transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 h-1 w-full rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-linear-to-r from-gold to-violet-premium" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLIENT TESTIMONIALS & TRUST */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Mijozlar fikri
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Mijozlarimiz Biz Haqimizda <span className="gradient-text">Nima Deydi?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Biz bilan hamkorlik qilgan yetakchi kompaniya rahbarlari va mutaxassislar fikrlari.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Sardor Tursunov',
                company: 'PayMe Uzbekistan',
                role: 'Head of Engineering',
                avatar: 'ST',
                rating: '⭐⭐⭐⭐⭐',
                text: 'Router Dom jamoasi bizning murakkab dashboard tizimimizni qayta qurdi. Sahifalararo o\'tish tezligi 40% oshdi va foydalanuvchilar qoniqishi sezilarli darajada yuksaldi.',
              },
              {
                name: 'Elena Volkova',
                company: 'TechFlow Berlin',
                role: 'Product Lead',
                avatar: 'EV',
                rating: '⭐⭐⭐⭐⭐',
                text: 'Eski tizimimizni React Router v7 ga hech qanday to\'xtalishlarsiz migratsiya qilib berishdi. Ularning React ekotizimi bo\'yicha bilimlari hayratlanarli darajada yuqori.',
              },
              {
                name: 'Otabek Yusupov',
                company: 'Uzum Market SPA',
                role: 'Tech Lead',
                avatar: 'OY',
                rating: '⭐⭐⭐⭐⭐',
                text: 'Minglab mahsulotlar, filterlar va dinamik qidiruv sahifalarida xotira oqib ketmasligi va silliq ishlashini ta\'minlashdi. Professional jamoa!',
              },
            ].map((t) => (
              <div
                key={t.name}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center gap-1 text-sm">{t.rating}</div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-gold to-violet-premium text-xs font-bold text-midnight">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LATEST BLOG POSTS PREVIEW */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
                Bilimlar Bazasi
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Blogdan <span className="gradient-text">So&apos;nggi Maqolalar</span>
              </h2>
              <p className="mt-2 text-slate-400">
                React Router va zamonaviy SPA dasturlash bo&apos;yicha foydali qo&apos;llanmalar.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-gold-light"
            >
              Barcha maqolalarni o&apos;qish ({posts.length} ta) →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-violet-premium/20 px-3 py-1 text-xs text-violet-glow font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500">{post.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white group-hover:text-gold-light transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs">
                  <span className="text-slate-500">{post.date}</span>
                  <span className="font-semibold text-gold">O&apos;qish →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. INTERACTIVE FAQ ACCORDION */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              FAQ
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Tez-tez Beriladigan <span className="gradient-text">Savollar</span>
            </h2>
            <p className="mt-3 text-slate-400">
              React Router DOM va bizning xizmatlarimiz bo&apos;yicha eng ko&apos;p beriladigan savollarga javoblar.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-white/8 bg-graphite/40 transition-all duration-200 hover:border-gold/20"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full cursor-pointer items-center justify-between p-6 text-left transition hover:bg-white/2"
                  >
                    <span className="text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <span
                      className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-gold transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-gold/15' : 'bg-white/5'
                      }`}
                    >
                      ↓
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/5 bg-midnight/50 p-6 pt-4 text-sm leading-relaxed text-slate-300 animate-fade-up">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. MEGA CALL TO ACTION BANNER */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-gold/30 bg-linear-to-r from-obsidian via-graphite to-midnight p-10 text-center shadow-2xl relative sm:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-premium/15 blur-3xl" />

          <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light">
            Hamkorlikni boshlang
          </span>
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">
            Loyihangiz uchun eng yaxshi <span className="gradient-text">SPA Arxitekturasini</span> quramiz
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            G&apos;oyalaringizni professional darajada amalga oshirish uchun biz bilan bog&apos;laning.
            Dastlabki maslahat va arxitektura auditi mutlaqo bepul!
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-4 text-sm font-semibold text-midnight shadow-lg shadow-gold/25 transition hover:scale-[1.03]"
            >
              Bepul konsultatsiya olish →
            </button>
            <Link
              to="/careers"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Jamoaga qo&apos;shilish
            </Link>
          </div>

          <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 text-xs text-slate-400">
            <div>📍 Toshkent, IT Park, 3-bino</div>
            <div>📞 +998 71 200 00 01</div>
            <div>✉️ contact@routerdom.uz</div>
          </div>
        </div>
      </section>
    </div>
  );
}
