import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { servicesList } from './Services';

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

  return (
    <div className="animate-fade-up">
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

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Boshqa xizmatlar</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="rounded-xl border border-white/6 bg-graphite p-6 transition hover:border-gold/30 hover:bg-slate-dark"
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-gold">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <h3 className="text-lg font-semibold text-white">
                Xizmat bosqichi {n}
              </h3>
              <p className="mt-3 leading-relaxed text-slate-400">
                Bu bo&apos;lim sahifaning scroll qilinishini ko&apos;rsatish uchun qo&apos;shilgan.
                Dynamic route parametrlari, useParams va useLocation hooklari birgalikda
                ishlaydi. Har bir xizmat o&apos;z identifikatori bilan alohida sahifada ochiladi.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
