import { Link } from 'react-router-dom';

export const servicesList = [
  {
    id: 'web-dev',
    title: 'Web Development',
    price: '5 000 000 so\'m',
    desc: 'React, Vite va Tailwind bilan zamonaviy SPA ilovalar.',
    tags: ['React', 'Router', 'Tailwind'],
  },
  {
    id: 'ui-design',
    title: 'UI/UX Design',
    price: '3 500 000 so\'m',
    desc: 'Premium dark tema va foydalanuvchi tajribasi dizayni.',
    tags: ['Figma', 'Prototip', 'Design System'],
  },
  {
    id: 'mobile-app',
    title: 'Mobile App',
    price: '8 000 000 so\'m',
    desc: 'Cross-platform mobil ilovalar va API integratsiyasi.',
    tags: ['React Native', 'API', 'Push'],
  },
  {
    id: 'consulting',
    title: 'Router Consulting',
    price: '1 500 000 so\'m',
    desc: 'React Router arxitekturasi va migratsiya maslahati.',
    tags: ['Audit', 'Migration', 'Best Practices'],
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    price: '2 000 000 so\'m',
    desc: 'SPA uchun SSR va meta tag optimizatsiyasi.',
    tags: ['SSR', 'Meta', 'Performance'],
  },
  {
    id: 'support',
    title: '24/7 Support',
    price: '1 000 000 so\'m/oy',
    desc: 'Doimiy texnik qo\'llab-quvvatlash va monitoring.',
    tags: ['Monitoring', 'Fix', 'Updates'],
  },
];

export default function Services() {
  return (
    <div className="animate-fade-up">
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Xizmatlar
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Bizning <span className="gradient-text">xizmatlar</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            Har bir xizmat uchun alohida sahifa —{' '}
            <code className="text-gold-light">Link</code> komponenti orqali
            dinamik marshrutga o&apos;ting.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="glass-panel group flex flex-col rounded-2xl p-8 transition-all hover:-translate-y-1 hover:border-gold/25 hover:shadow-xl hover:shadow-gold/5"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-white group-hover:text-gold-light">
                  {service.title}
                </h2>
                <span className="rounded-lg bg-violet-premium/20 px-2 py-1 text-xs text-violet-glow">
                  →
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                {service.desc}
              </p>
              <p className="mt-4 text-lg font-bold text-gold">{service.price}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Nima uchun Link?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: 'SPA navigatsiya', text: 'Sahifa qayta yuklanmaydi, tez o\'tish.' },
              { title: 'SEO friendly', text: 'To\'g\'ri href atributlari bilan.' },
              { title: 'Accessibility', text: 'Klaviatura va screen reader qo\'llab-quvvatlash.' },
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
