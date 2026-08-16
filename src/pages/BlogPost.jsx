import { useState } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { posts } from './Blog';

const sections = [
  {
    id: 'kirish',
    title: 'Kirish',
    blocks: [
      'React Router DOM — zamonaviy Single Page Application (SPA) ilovalar uchun eng mashhur navigatsiya kutubxonasi. U sahifalar orasida tez o\'tish, URL boshqaruvi va browser history bilan ishlash imkonini beradi.',
      'Ushbu maqolada siz React Router DOM ning barcha muhim jihatlari bilan tanishasiz: asosiy komponentlar, hooklar, dinamik marshrutlar, nested routes, lazy loading va boshqa professional amaliyotlar. Har bir bo\'lim oxirida amaliy misollar keltirilgan.',
      'Maqola davomida biz quyidagi savollarga javob beramiz: React Router nima uchun kerak? Link va NavLink farqi nimada? useParams qanday ishlaydi? Nested routes qachon kerak? Protected routes qanday yasaladi?',
    ],
  },
  {
    id: 'asosiy-komponentlar',
    title: 'Asosiy komponentlar',
    blocks: [
      'React Router DOM ning eng asosiy komponentlari — BrowserRouter, Routes, Route va Link. BrowserRouter ilovani URL history bilan bog\'laydi, Routes esa barcha marshrutlarni boshqaradi, Route har bir sahifani belgilaydi.',
      'Link komponenti standart anchor tegi o\'rniga ishlatiladi. U sahifa qayta yuklanmasdan o\'tishni ta\'minlaydi va brauzer history si bilan to\'g\'ri ishlaydi. NavLink esa Link ning kengaytirilgan versiyasi bo\'lib, faol sahifani aniqlash imkonini beradi.',
    ],
  },
  {
    id: 'dynamic-routing',
    title: 'Dynamic Routing va useParams',
    blocks: [
      'Dynamic route URL dagi o\'zgaruvchan qismlarni tutib oladi. Masalan, /services/:id shablonida :id har bir so\'rovda boshqacha bo\'ladi. useParams hook shu qiymatni komponentga uzatadi.',
      'Bu yondashuv yuzlab sahifalarni bitta shablon bilan boshqarish imkonini beradi. Masalan, blog postlar, mahsulot sahifalari, foydalanuvchi profillari — barchasi bitta shablon va dinamik identifikator orqali ishlaydi.',
    ],
  },
  {
    id: 'nested-routes',
    title: 'Nested Routes va Outlet',
    blocks: [
      'Nested routes yordamida murakkab ilova strukturalarini tashkil qilish mumkin. Layout komponenti Outlet orqali child route\'larni render qiladi — bu navbar va footer bir marta yoziladi, kontent esa o\'zgaradi degan ma\'noni anglatadi.',
      'Bu arxitektura ayniqsa dashboard ilovalar, boshqaruv panellari va tab navigatsiyasida juda qulay. Har bir bo\'lim o\'z sub-routelariga ega bo\'lishi mumkin va ularning barchasi umumiy layout ichida render bo\'ladi.',
    ],
  },
  {
    id: 'hooklar',
    title: 'Hooklar: useLocation, useNavigate',
    blocks: [
      'useLocation hook joriy URL haqida to\'liq ma\'lumot beradi: pathname, search (query params), hash va state. Bu hook analytics, breadcrumb va conditional rendering uchun juda foydali.',
      'useNavigate hook esa dasturiy navigatsiya uchun ishlatiladi. navigate("/path") — aniq sahifaga, navigate(-1) — orqaga, navigate("/contact", { state: { data } }) — ma\'lumot uzatish bilan.',
      'Ikkala hook ham foydalanuvchi hodisalari bilan ishlaganda juda muhim: login qilgandan keyin, to\'lov yakunlangach, forma yuborilgach — bularning barchasida dasturiy navigatsiya kerak bo\'ladi.',
    ],
  },
  {
    id: 'lazy-loading',
    title: 'Lazy Loading va Performance',
    blocks: [
      'Production loyihalarda lazy loading va code splitting muhim. React.lazy va Suspense bilan route darajasida komponentlarni kechiktirib yuklash sahifa ochilish tezligini sezilarli oshiradi.',
      'Natijada dastlabki yuklanma kichik bo\'ladi, chunki faqat kerakli sahifalar yuklanadi. Qolgan sahifalar foydalanuvchi ochganda on-demand tarzda yuklab olinadi. Bu ayniqsa katta ilovalarda sezilarli farq beradi.',
    ],
  },
];

const codeSamples = [
  {
    title: 'Dinamik route misoli',
    code: `import { useParams } from 'react-router-dom';

export default function ServiceDetail() {
  const { id } = useParams();
  return (
    <div>
      <h1>Tanlangan xizmat: {id}</h1>
      {/* URL: /services/web-dev -> id = "web-dev" */}
    </div>
  );
}`,
  },
  {
    title: 'Nested layout misoli',
    code: `import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />  {/* child route shu yerda render bo'ladi */}
      </main>
      <Footer />
    </div>
  );
}`,
  },
  {
    title: 'NavLink active state',
    code: `import { NavLink } from 'react-router-dom';

<NavLink
  to="/services"
  className={({ isActive }) =>
    isActive ? 'text-gold font-bold' : 'text-slate-400'
  }
>
  Xizmatlar
</NavLink>`},
  {
    title: 'Lazy loading',
    code: `import { lazy, Suspense } from 'react';

const About = lazy(() => import('./pages/About'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  );
}`,
  },
];

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Maqola topilmadi</h1>
        <p className="mt-4 font-mono text-slate-400">{location.pathname}</p>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="mt-8 cursor-pointer rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-midnight"
        >
          Blogga qaytish
        </button>
      </div>
    );
  }

  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);
  const currentSection = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <div className="animate-fade-up">
      {/* Article header */}
      <article className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mb-8 flex cursor-pointer items-center gap-2 text-sm text-slate-400 hover:text-gold"
          >
            ← Barcha maqolalar
          </button>

          <span className="rounded-full bg-violet-premium/20 px-3 py-1 text-xs text-violet-glow">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime} o&apos;qish</span>
            <span>·</span>
            <span className="font-mono text-xs text-slate-600">{location.pathname}</span>
          </div>

          <div className="mt-8 rounded-2xl border border-white/6 bg-graphite p-6">
            <p className="text-sm font-semibold text-white">Maqola muallifi</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-gold to-violet-premium text-sm font-bold text-midnight">
                RD
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Router Dom Jamoasi</p>
                <p className="text-xs text-slate-500">Senior Frontend Engineers · Toshkent</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Body with TOC */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          {/* Table of contents */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-white/6 bg-graphite/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Mundarija</p>
              <nav className="mt-4 space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSection(s.id)}
                    className={`block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm transition ${
                      activeSection === s.id
                        ? 'bg-gold/10 font-semibold text-gold-light'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </nav>
              <div className="mt-6 border-t border-white/6 pt-4">
                <p className="text-xs text-slate-500">O&apos;qish vaqti</p>
                <p className="mt-1 text-sm font-semibold text-white">{post.readTime}</p>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-9">
            <div className="space-y-6">
              {currentSection.blocks.map((block, i) => (
                <p key={i} className="leading-relaxed text-slate-400">
                  {block}
                </p>
              ))}
            </div>

            {/* Code samples */}
            <div className="mt-10">
              <h2 className="text-xl font-bold text-white">Amaliy kod namunalari</h2>
              <div className="mt-6 space-y-6">
                {codeSamples.map((sample) => (
                  <div key={sample.title} className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
                    <div className="flex items-center justify-between border-b border-white/10 bg-graphite px-6 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-red-500/80" />
                        <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                        <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 font-mono text-xs text-slate-400">{sample.title}</span>
                      </div>
                      <span className="rounded bg-violet-premium/20 px-2 py-0.5 text-xs text-violet-glow">JSX</span>
                    </div>
                    <pre className="overflow-x-auto p-6 font-mono text-xs leading-relaxed text-slate-300">
                      <code>{sample.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary cards */}
            <div className="mt-10">
              <h2 className="text-xl font-bold text-white">Asosiy xulosalar</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: '📌', title: 'Esda saqlang', text: 'Link sahifa qayta yuklamaydi, NavLink esa faol holatni ko\'rsatadi.' },
                  { icon: '💡', title: 'Maslahat', text: 'Katta ilovalarda har doim lazy loading ishlating.' },
                  { icon: '⚠️', title: 'Ogohlantirish', text: 'Router ichida <a href> o\'rniga Link ishlating.' },
                ].map((card) => (
                  <div key={card.title} className="glass-panel rounded-2xl p-6">
                    <span className="text-2xl">{card.icon}</span>
                    <h3 className="mt-3 font-semibold text-white">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-gold/20 bg-gold/5 p-6">
              <p className="text-sm text-gold-light">
                💡 Maslahat: Bu maqolada qo&apos;llangan barcha hook va komponentlarni
                bizning demo loyihamizda jonli ko&apos;rishingiz mumkin. Har bir sahifa
                o&apos;z marshruti bilan ishlaydi va kod manbalarini ko&apos;rsatadi.
              </p>
            </div>

            {/* Share */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="text-sm text-slate-500">Ulashish:</span>
              {['Telegram', 'X', 'LinkedIn', 'Facebook'].map((s) => (
                <span
                  key={s}
                  className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-slate-300 transition hover:border-gold/30 hover:text-white"
                >
                  {s}
                </span>
              ))}
              <span className="ml-auto rounded-full border border-gold/20 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold-light">
                #{post.category.toLowerCase()}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-bold text-white">O&apos;xshash maqolalar</h2>
          <div className="mt-6 space-y-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="glass-panel block rounded-xl p-5 transition hover:border-gold/30"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-violet-premium/20 px-2.5 py-0.5 text-xs text-violet-glow">
                    {p.category}
                  </span>
                  <span className="text-xs text-slate-500">{p.readTime}</span>
                </div>
                <h3 className="mt-2 font-medium text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.excerpt}</p>
              </Link>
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
              Maqola sizga <span className="gradient-text">yoqdimi?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Bunday maqolalar haftada bir marta chiqadi. Yangilanishlardan xabardor bo&apos;ling.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/blog"
                className="rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
              >
                Boshqa maqolalar →
              </Link>
              <Link
                to="/contact"
                className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold/30"
              >
                Savolingiz bormi?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
