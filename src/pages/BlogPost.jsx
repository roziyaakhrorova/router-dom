import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { posts } from './Blog';

const contentBlocks = [
  'React Router DOM — zamonaviy Single Page Application (SPA) ilovalar uchun eng mashhur navigatsiya kutubxonasi. U sahifalar orasida tez o\'tish, URL boshqaruvi va browser history bilan ishlash imkonini beradi.',
  'Nested routes yordamida murakkab ilova strukturalarini tashkil qilish mumkin. Layout komponenti Outlet orqali child route\'larni render qiladi — bu navbar va footer bir marta yoziladi, kontent esa o\'zgaradi degan ma\'noni anglatadi.',
  'useLocation hook joriy URL haqida to\'liq ma\'lumot beradi: pathname, search (query params), hash va state. Bu hook analytics, breadcrumb va conditional rendering uchun juda foydali.',
  'useNavigate hook esa dasturiy navigatsiya uchun ishlatiladi. navigate("/path") — aniq sahifaga, navigate(-1) — orqaga, navigate("/contact", { state: { data } }) — ma\'lumot uzatish bilan.',
  'NavLink komponenti Link ning kengaytirilgan versiyasi. isActive prop orqali faol sahifani ajratib ko\'rsatish oson. className yoki style callback funksiyasi qabul qiladi.',
  'Production loyihalarda lazy loading va code splitting muhim. React.lazy va Suspense bilan route darajasida komponentlarni kechiktirib yuklash sahifa ochilish tezligini sezilarli oshiradi.',
];

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Maqola topilmadi</h1>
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

  return (
    <div className="animate-fade-up">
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

          <div className="mt-10 space-y-6">
            {contentBlocks.map((block, i) => (
              <p key={i} className="leading-relaxed text-slate-400">
                {block}
              </p>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-gold/20 bg-gold/5 p-6">
            <p className="text-sm text-gold-light">
              💡 Maslahat: Bu maqolada qo&apos;llangan barcha hook va komponentlarni
              bizning demo loyihamizda jonli ko&apos;rishingiz mumkin.
            </p>
          </div>
        </div>
      </article>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold text-white">O&apos;xshash maqolalar</h2>
          <div className="mt-6 space-y-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="block rounded-xl border border-white/6 bg-graphite p-4 transition hover:border-gold/30"
              >
                <h3 className="font-medium text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
