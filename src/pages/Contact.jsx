import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Contact() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);

  const selectedService = location.state?.service;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => navigate('/'), 2500);
  };

  return (
    <div className="animate-fade-up">
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Aloqa
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Biz bilan <span className="gradient-text">bog&apos;laning</span>
          </h1>
          <p className="mt-6 text-lg text-slate-400">
            useLocation state orqali xizmat nomi uzatilishi mumkin.
          </p>

          {selectedService && (
            <div className="mt-6 rounded-xl border border-violet-premium/30 bg-violet-premium/10 px-4 py-3 text-sm text-violet-glow">
              Tanlangan xizmat: <strong>{selectedService}</strong> (location.state)
            </div>
          )}

          {sent ? (
            <div className="mt-10 rounded-2xl border border-gold/30 bg-gold/10 p-10 text-center">
              <p className="text-2xl">✓</p>
              <p className="mt-4 text-lg font-semibold text-gold-light">
                Xabar yuborildi! Bosh sahifaga yo&apos;naltirilmoqda...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div className="glass-panel rounded-2xl p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-slate-400">Ism</label>
                    <input
                      required
                      type="text"
                      className="w-full rounded-xl border border-white/10 bg-midnight px-4 py-3 text-white outline-none transition focus:border-gold/50"
                      placeholder="Ismingiz"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-slate-400">Email</label>
                    <input
                      required
                      type="email"
                      className="w-full rounded-xl border border-white/10 bg-midnight px-4 py-3 text-white outline-none transition focus:border-gold/50"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label className="mb-2 block text-sm text-slate-400">Xabar</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-midnight px-4 py-3 text-white outline-none transition focus:border-gold/50"
                    placeholder="Loyihangiz haqida yozing..."
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full cursor-pointer rounded-xl bg-linear-to-r from-gold to-gold-light py-3.5 text-sm font-semibold text-midnight transition hover:shadow-lg hover:shadow-gold/25"
                >
                  Yuborish
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            { label: 'Manzil', value: 'Toshkent, O\'zbekiston' },
            { label: 'Telefon', value: '+998 90 123 45 67' },
            { label: 'Email', value: 'info@routerdom.uz' },
          ].map((item) => (
            <div key={item.label} className="glass-panel rounded-2xl p-6 text-center">
              <p className="text-xs uppercase tracking-widest text-slate-500">{item.label}</p>
              <p className="mt-2 font-medium text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/5 bg-graphite/50 p-6"
            >
              <h3 className="font-semibold text-slate-300">FAQ #{i + 1}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                React Router DOM bilan ishlashda eng ko&apos;p beriladigan savollardan biri.
                Bu bo&apos;lim scroll funksiyasini namoyish etish uchun qo&apos;shilgan.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
