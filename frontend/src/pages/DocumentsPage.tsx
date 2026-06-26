export default function DocumentsPage() {
  const docs = [
      { name: 'Aadhaar Card', status: 'Verified' },
      { name: 'PAN Card', status: 'Verified' },
      { name: '10th Marksheet', status: 'Verified' },
    { name: '12th Marksheet', status: 'Missing' },
    { name: 'Income Certificate', status: 'Missing' },
    { name: 'Domicile Certificate', status: 'Missing' },
    { name: 'Resume', status: 'Ready' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Documents</h1>
        <p className="mt-2 text-sm text-slate-600">Upload and review your current citizen documents.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {docs.map((doc) => (
          <article key={doc.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{doc.name}</h2>
            <p className="mt-4 text-sm text-slate-600">Status: <span className="font-semibold text-slate-800">{doc.status}</span></p>
            <button className="mt-6 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Upload / Update</button>
          </article>
        ))}
      </div>
        <div className="mt-6">
          <UploadForm />
        </div>
    </div>
  );
}
