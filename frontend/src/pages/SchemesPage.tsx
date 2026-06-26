const schemes = [
  { title: 'PM Awas Yojana', eligible: true, missing: ['Income Certificate'] },
  { title: 'Skill India', eligible: false, missing: ['PAN Card'] },
  { title: 'Kisan Samman Nidhi', eligible: true, missing: [] },
];

export default function SchemesPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Scheme Eligibility Checker</h1>
        <p className="mt-2 text-sm text-slate-600">Enter a few details to discover government schemes you qualify for.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {schemes.map((scheme) => (
          <div key={scheme.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{scheme.title}</h2>
            <p className="mt-3 text-sm text-slate-600">Eligibility: {scheme.eligible ? 'Yes' : 'No'}</p>
            {scheme.missing.length > 0 ? (
              <p className="mt-4 text-sm text-rose-700">Missing: {scheme.missing.join(', ')}</p>
            ) : (
              <p className="mt-4 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">Ready to apply</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
