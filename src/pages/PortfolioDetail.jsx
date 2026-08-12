import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { projects } from './Portfolio';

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

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-bold text-white">Boshqa loyihalar</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p.id}
                to={`/portfolio/${p.id}`}
                className="rounded-xl border border-white/6 bg-graphite p-6 transition hover:border-gold/30"
              >
                <p className="text-xs text-slate-500">{p.category}</p>
                <h3 className="mt-1 font-semibold text-white">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
