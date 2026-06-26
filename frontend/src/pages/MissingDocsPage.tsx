const goals = [
  'College Admission',
  'Government Job',
  'Private Job',
  'Scholarship',
  'Government Scheme',
  'Business Registration',
];

export default function MissingDocsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Missing Document Advisor</h1>
        <p className="mt-2 text-sm text-slate-600">Select a goal to see your missing documents and next steps.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {goals.map((goal) => (
          <div key={goal} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{goal}</h2>
            <p className="mt-3 text-sm text-slate-600">Recommended documents for your goal.</p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Example: Scholarship</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="font-semibold text-emerald-900">Available</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>✓ Aadhaar</li>
              <li>✓ 10th Marksheet</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <p className="font-semibold text-rose-900">Missing</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>✗ Income Certificate</li>
              <li>✗ Domicile Certificate</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
