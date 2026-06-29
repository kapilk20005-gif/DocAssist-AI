export default function AdminPage() {
  const schemes = ['PM Awas Yojana', 'Skill India', 'Kisan Samman Nidhi'];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Admin Panel</h1>
        <p className="mt-2 text-sm text-slate-600">Manage users, schemes, document categories, and platform analytics.</p>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Government Schemes</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {schemes.map((scheme) => (
            <div key={scheme} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-semibold text-slate-900">{scheme}</p>
              <button className="mt-3 rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700">Edit</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
