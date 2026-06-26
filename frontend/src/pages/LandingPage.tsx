import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">AWAAZ AI</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 sm:text-5xl">Citizen Document Assistant for India</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Discover missing documents, understand how to obtain them, and find government schemes with practical AI guidance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700" to="/signup">Get Started</Link>
            <Link className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100" to="/assistant">Try Assistant</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Missing Documents', description: 'Find what is missing for your job, education, or schemes.' },
          { title: 'AI Guidance', description: 'Ask practical questions in Hindi or English and get step-by-step advice.' },
          { title: 'Scheme Eligibility', description: 'Discover government benefits you qualify for with the documents you already have.' },
        ].map((card) => (
          <div key={card.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
