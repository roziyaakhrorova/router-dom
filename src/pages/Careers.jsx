import { Link, useNavigate } from 'react-router-dom';

const openings = [
  {
    id: 'senior-react-dev',
    title: 'Senior React Developer',
    type: 'To\'liq vaqt',
    location: 'Toshkent / Remote',
    salary: '15 000 000 — 25 000 000 so\'m',
    desc: 'React Router, TypeScript va zamonaviy frontend arxitektura bilim talab qilinadi.',
  },
  {
    id: 'ui-designer',
    title: 'UI/UX Designer',
    type: 'To\'liq vaqt',
    location: 'Toshkent',
    salary: '10 000 000 — 18 000 000 so\'m',
    desc: 'Figma, design systems va dark premium UI tajribasi kerak.',
  },
  {
    id: 'backend-engineer',
    title: 'Backend Engineer',
    type: 'To\'liq vaqt',
    location: 'Remote',
    salary: '12 000 000 — 22 000 000 so\'m',
    desc: 'Node.js, PostgreSQL, REST/GraphQL API ishlab chiqish.',
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    type: 'To\'liq vaqt',
    location: 'Toshkent / Berlin',
    salary: '14 000 000 — 24 000 000 so\'m',
    desc: 'Docker, CI/CD, AWS va monitoring tizimlari.',
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    type: 'To\'liq vaqt',
    location: 'Toshkent',
    salary: '8 000 000 — 14 000 000 so\'m',
    desc: 'Cypress, Jest va E2E testlar yozish tajribasi.',
  },
  {
    id: 'intern-frontend',
    title: 'Frontend Intern',
    type: 'Stajirovka',
    location: 'Toshkent',
    salary: '3 000 000 — 5 000 000 so\'m',
    desc: 'React asoslari bilgan talabalar uchun 6 oylik stajirovka.',
  },
];

const benefits = [
  { icon: '💰', title: 'Raqobatbardosh maosh', desc: 'Bozor darajasidagi maosh va yillik bonus.' },
  { icon: '🏠', title: 'Remote ish', desc: 'Hybrid yoki to\'liq remote format.' },
  { icon: '📚', title: 'O\'qish byudjeti', desc: 'Kurslar, konferensiyalar va kitoblar uchun.' },
  { icon: '🏥', title: 'Sog\'liqni saqlash', desc: ' Tibbiy sug\'urta va sport zaliga abonement.' },
  { icon: '🌴', title: 'Ta\'til', desc: '24 kun pullik ta\'til + bayram kunlari.' },
  { icon: '💻', title: 'Jihozlar', desc: 'MacBook Pro yoki ekvivalent + monitor.' },
];

export default function Careers() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up">
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Karyera</span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            Jamoamizga <span className="gradient-text">qo&apos;shiling</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            45+ mutaxassis bilan birgalikda dunyoga daraja loyihalar yarating.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Imtiyozlar</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="glass-panel rounded-2xl p-6">
                <span className="text-2xl">{b.icon}</span>
                <h3 className="mt-3 font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-white">Ochiq vakansiyalar</h2>
          <div className="mt-8 space-y-4">
            {openings.map((job) => (
              <div
                key={job.id}
                className="glass-panel flex flex-col gap-4 rounded-2xl p-8 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span>{job.type}</span>
                    <span>·</span>
                    <span>{job.location}</span>
                    <span>·</span>
                    <span className="text-gold">{job.salary}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">{job.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact', { state: { service: `Vakansiya: ${job.title}` } })}
                  className="shrink-0 cursor-pointer rounded-xl bg-violet-premium/20 px-6 py-3 text-sm font-medium text-violet-glow transition hover:bg-violet-premium/30"
                >
                  Ariza yuborish
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <h2 className="text-2xl font-bold text-white">Kompaniya madaniyati</h2>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-obsidian/80 p-8">
              <h3 className="font-semibold text-gold-light">Madaniyat tamoyili #{n}</h3>
              <p className="mt-3 leading-relaxed text-slate-400">
                Biz ochiq muloqot, doimiy o&apos;rganish va jamoaviy ishga qadrlaymiz.
                Har bir xodim o&apos;z fikrini erkin bildira oladi. Code review jarayoni
                o&apos;rganish vositasi sifatida qurilgan, tanqid emas. Haftalik tech talk
                va internal workshoplar o&apos;tkazamiz.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center rounded-3xl border border-white/6 bg-graphite p-12 text-center">
          <h3 className="text-2xl font-bold text-white">Studiyamiz haqida ko&apos;proq bilmoqchimisiz?</h3>
          <Link
            to="/about"
            className="mt-6 rounded-xl bg-gold px-8 py-3 text-sm font-semibold text-midnight transition hover:bg-gold-light"
          >
            Biz haqimizda
          </Link>
        </div>
      </section>
    </div>
  );
}
