import { useState } from 'react';
import { Link } from 'react-router-dom';

export const posts = [
  {
    slug: 'react-router-v7-yangiliklari',
    title: 'React Router v7: Nima yangi?',
    excerpt: 'Data routers, lazy loading va type-safe routing haqida to\'liq qo\'llanma.',
    date: '2026-02-15',
    readTime: '8 daqiqa',
    category: 'Tutorial',
    featured: true,
  },
  {
    slug: 'nested-routes-qollanma',
    title: 'Nested Routes to\'liq qo\'llanma',
    excerpt: 'Layout routes, Outlet va chuqur marshrutlar tuzish bo\'yicha amaliy misollar.',
    date: '2026-01-28',
    readTime: '12 daqiqa',
    category: 'Guide',
  },
  {
    slug: 'uselocation-vs-usenavigate',
    title: 'useLocation vs useNavigate',
    excerpt: 'Qachon qaysi hookni ishlatish kerak — amaliy misollar bilan.',
    date: '2026-01-10',
    readTime: '6 daqiqa',
    category: 'Hooks',
  },
  {
    slug: 'spa-seo-optimizatsiya',
    title: 'SPA uchun SEO optimizatsiya',
    excerpt: 'Meta taglar, SSR va React Router bilan qidiruv tizimlariga moslash.',
    date: '2025-12-20',
    readTime: '10 daqiqa',
    category: 'SEO',
  },
  {
    slug: 'protected-routes-auth',
    title: 'Protected Routes va Auth',
    excerpt: 'Autentifikatsiya, role-based access va redirect strategiyalari.',
    date: '2025-12-05',
    readTime: '9 daqiqa',
    category: 'Security',
  },
  {
    slug: 'tailwind-dark-premium',
    title: 'Tailwind bilan Premium Dark UI',
    excerpt: 'Dark tema, glass morphism va gradient effektlar yaratish.',
    date: '2025-11-18',
    readTime: '7 daqiqa',
    category: 'Design',
  },
  {
    slug: 'react-router-lazy-loading',
    title: 'Lazy Loading va Code Splitting',
    excerpt: 'Sahifa ochilish tezligini React.lazy va Suspense bilan 3x oshiring.',
    date: '2025-10-30',
    readTime: '9 daqiqa',
    category: 'Performance',
  },
  {
    slug: 'error-boundaries-404',
    title: 'Error Boundaries va 404 sahifalar',
    excerpt: 'Xatoliklarni chiroyli boshqarish va fallback UI yaratish usullari.',
    date: '2025-10-12',
    readTime: '6 daqiqa',
    category: 'Guide',
  },
  {
    slug: 'react-router-ssr',
    title: 'React Router va SSR/SSG',
    excerpt: 'Server-side rendering bilan SPA SEO muammosini yechish.',
    date: '2025-09-25',
    readTime: '11 daqiqa',
    category: 'SEO',
  },
];

const categories = ['Hammasi', 'Tutorial', 'Guide', 'Hooks', 'SEO', 'Security', 'Design', 'Performance'];

const stats = [
  { value: '120+', label: 'Maqolalar' },
  { value: '25k+', label: 'Oylik o\'quvchilar' },
  { value: '4.8/5', label: 'O\'rtacha baho' },
  { value: '15+', label: 'Davlatdagi o\'quvchilar' },
];

const topics = [
  { icon: '🛤️', title: 'Routing asoslari', desc: 'Routes, Route va Link komponentlari bilan boshlang\'ich tushunchalar.' },
  { icon: '⚡', title: 'Hooklar', desc: 'useParams, useNavigate, useLocation — har biri alohida chuqur maqola.' },
  { icon: '🔒', title: 'Xavfsizlik', desc: 'Protected routes, auth va role-based access strategiyalari.' },
  { icon: '🚀', title: 'Performance', desc: 'Lazy loading, code splitting va optimizatsiya amaliyotlari.' },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('Hammasi');
  const [subscribed, setSubscribed] = useState(false);

  const featured = posts.find((p) => p.featured) || posts[0];
  const filtered =
    activeCategory === 'Hammasi'
      ? posts.filter((p) => !p.featured)
      : posts.filter((p) => !p.featured && p.category === activeCategory);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="px-4 pt-24 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">Blog</span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Maqolalar va <span className="gradient-text">qo&apos;llanmalar</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            React Router, React va zamonaviy veb ishlab chiqish bo&apos;yicha foydali materiallar.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Featured post */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            ⭐ Tavsiya etilgan maqola
          </span>
          <Link
            to={`/blog/${featured.slug}`}
            className="group mt-6 block overflow-hidden rounded-3xl border border-gold/20 bg-linear-to-r from-obsidian via-graphite to-midnight transition hover:border-gold/40"
          >
            <div className="p-10 lg:p-14">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-light">
                  {featured.category}
                </span>
                <span className="text-xs text-slate-500">{featured.date}</span>
                <span className="text-xs text-slate-600">· {featured.readTime}</span>
              </div>
              <h2 className="mt-5 max-w-3xl text-2xl font-bold text-white group-hover:text-gold-light sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">{featured.excerpt}</p>
              <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-gold">
                <span>To&apos;liq o&apos;qish</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories */}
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

      {/* Posts list */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-white/6 bg-graphite p-10 text-center">
              <p className="text-slate-400">
                Ushbu kategoriyada hozircha maqola yo&apos;q. Tez orada yangilanadi!
              </p>
            </div>
          )}
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="glass-panel group flex flex-col gap-4 rounded-2xl p-8 transition hover:-translate-y-0.5 hover:border-gold/20 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-violet-premium/20 px-3 py-1 text-xs text-violet-glow">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-500">{post.date}</span>
                  <span className="text-xs text-slate-600">· {post.readTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-gold-light">
                  {post.title}
                </h2>
                <p className="mt-2 text-slate-400">{post.excerpt}</p>
              </div>
              <span className="shrink-0 text-gold">O&apos;qish →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Topics */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-glow">
              Mavzular
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Nima haqida <span className="gradient-text">yozamiz?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Har bir mavzu bo&apos;yicha chuqur, amaliy va isbotlangan maqolalar.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <div key={topic.title} className="glass-panel rounded-2xl p-7 transition hover:-translate-y-1 hover:border-gold/25">
                <span className="text-3xl">{topic.icon}</span>
                <h3 className="mt-4 font-semibold text-white">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{topic.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why blog */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Afzalliklar
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">Nega bizning <span className="gradient-text">blog?</span></h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Amaliy misollar', text: 'Har bir maqolada ishlaydigan kod namunalari. Kodni nusxalab, darhol loyihangizda sinab ko\'rishingiz mumkin.' },
              { title: 'Yangilanishlar', text: 'React Router va React ekosistemidagi so\'nggi yangiliklar. v7 kabi yangi versiyalar chiqishi bilan birinchi bo\'lib yoritamiz.' },
              { title: 'Best practices', text: 'Production loyihalardan olingan tajriba. Faqat nazariya emas — real muammolarning real yechimlari.' },
              { title: 'Real loyihalar', text: 'PayMe, Uzum Market kabi loyihalardan olingan real keyslar va ularning yechimlari.' },
              { title: 'O\'zbek tilida', text: 'To\'liq o\'zbek tilidagi texnik maqolalar. Tushunarli til va ko\'rgazmali misollar.' },
              { title: 'Bepul', text: 'Barcha maqolalar bepul. Premium kontent ham hech qachon pullik bo\'lmaydi.' },
            ].map((item) => (
              <div key={item.title} className="glass-panel rounded-xl p-6 transition hover:border-gold/20">
                <h3 className="font-semibold text-gold-light">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel glow-border rounded-3xl p-10 text-center sm:p-14">
            <span className="text-3xl">📬</span>
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              Yangi maqolalardan <span className="gradient-text">xabardor bo&apos;ling</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Haftada bir marta eng foydali maqolalar va yangiliklar emailingizga keladi. Spam yo&apos;q, istalgan payt obunani bekor qilishingiz mumkin.
            </p>
            {subscribed ? (
              <div className="mx-auto mt-8 max-w-md rounded-xl border border-gold/30 bg-gold/10 p-6">
                <p className="font-semibold text-gold-light">✓ Obuna muvaffaqiyatli!</p>
                <p className="mt-2 text-sm text-slate-400">
                  Birinchi xat sizga tez orada keladi. Rahmat!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  required
                  type="email"
                  placeholder="email@example.com"
                  className="flex-1 rounded-xl border border-white/10 bg-midnight px-4 py-3 text-white outline-none transition focus:border-gold/50"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light px-6 py-3 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
                >
                  Obuna bo&apos;lish
                </button>
              </form>
            )}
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
              Bizning maqolalar sizga <span className="gradient-text">yordam beradimi?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              O&apos;z loyihangizda React Router DOM qo&apos;llash bo&apos;yicha maslahat kerakmi?
              Mutaxassislarimiz yordam berishga tayyor.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-xl bg-linear-to-r from-gold to-gold-light px-8 py-3.5 text-sm font-semibold text-midnight transition hover:scale-[1.02]"
            >
              Mutaxassis bilan bog&apos;lanish →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
