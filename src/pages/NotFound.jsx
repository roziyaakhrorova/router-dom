import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center animate-fade-up">
      <p className="text-8xl font-bold gradient-text">404</p>
      <h1 className="mt-4 text-3xl font-bold text-white">Sahifa topilmadi</h1>
      <p className="mt-4 max-w-md text-slate-400">
        Siz qidirayotgan sahifa mavjud emas. Route path=&quot;*&quot; element
        orqali ushbu sahifa ko&apos;rsatiladi.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-gold-light"
        >
          Bosh sahifa
        </Link>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="cursor-pointer rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold/30"
        >
          Orqaga
        </button>
      </div>
    </div>
  );
}
