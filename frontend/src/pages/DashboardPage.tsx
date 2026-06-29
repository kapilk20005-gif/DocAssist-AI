const data = [
  { label: 'Total Documents', value: 7 },
  { label: 'Verified Documents', value: 4 },
  { label: 'Missing Documents', value: 3 },
  { label: 'Readiness Score', value: '78/100' },
];

const docs = [
  'Aadhaar Card',
  'PAN Card',
  '10th Marksheet',
  '12th Marksheet',
  'Income Certificate',
  'Domicile Certificate',
  'Caste Certificate',
  'Bank Passbook',
  'Driving Licence',
  'Resume',
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.map((item) => (
          <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Citizen Readiness Summary</h2>
            <p className="mt-2 text-sm text-slate-600">Track your documents and eligibility in one place.</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">Ready</span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {docs.slice(0, 5).map((doc) => (
            <div key={doc} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-medium text-slate-900">{doc}</p>
              <p className="mt-1 text-sm text-slate-500">Status: <span className="font-semibold text-slate-700">Available</span></p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
