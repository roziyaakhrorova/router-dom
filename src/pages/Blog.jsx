import { Link } from 'react-router-dom';

export const posts = [
  {
    slug: 'react-router-v7-yangiliklari',
    title: 'React Router v7: Nima yangi?',
    excerpt: 'Data routers, lazy loading va type-safe routing haqida to\'liq qo\'llanma.',
    date: '2026-02-15',
    readTime: '8 daqiqa',
    category: 'Tutorial',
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
];

export default function Blog() {
  return (
    <div className="animate-fade-up">
      <section className="px-4 py-24 sm:px-6 lg:px-8">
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

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {posts.map((post) => (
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

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Nega bizning blog?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Amaliy misollar', text: 'Har bir maqolada ishlaydigan kod namunalari.' },
              { title: 'Yangilanishlar', text: 'React Router va React ekosistemidagi so\'nggi yangiliklar.' },
              { title: 'Best practices', text: 'Production loyihalardan olingan tajriba.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-white/6 bg-graphite p-6">
                <h3 className="font-semibold text-gold-light">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
