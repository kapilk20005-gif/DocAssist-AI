import React, { useState } from 'react';
import api from '../lib/api';

const documentOptions = [
  { label: 'Aadhaar Card', value: 'AADHAAR_CARD' },
  { label: 'PAN Card', value: 'PAN_CARD' },
  { label: '10th Marksheet', value: 'MARKSHEET_10TH' },
  { label: '12th Marksheet', value: 'MARKSHEET_12TH' },
  { label: 'Income Certificate', value: 'INCOME_CERTIFICATE' },
  { label: 'Domicile Certificate', value: 'DOMICILE_CERTIFICATE' },
  { label: 'Caste Certificate', value: 'CASTE_CERTIFICATE' },
  { label: 'Bank Passbook', value: 'BANK_PASSBOOK' },
  { label: 'Driving Licence', value: 'DRIVING_LICENCE' },
  { label: 'Resume', value: 'RESUME' },
];

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState(documentOptions[0].value);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage('Please choose a file');
      return;
    }

    const fd = new FormData();
    fd.append('file', file);
    fd.append('documentType', docType);

    try {
      const res = await api.post('/documents/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMessage('Upload successful');
      console.log('upload res', res.data);
    } catch (err: any) {
      setMessage(err?.response?.data || err.message || 'Upload failed');
    }
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Upload Document</h2>
      <p className="mt-2 text-sm text-slate-600">Upload PDF or image and let AWAAZ extract text and detect type.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-sm text-slate-600">Document Type</label>
          <select value={docType} onChange={(e) => setDocType(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            {documentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-600">File</label>
          <input className="mt-2 w-full" type="file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Upload</button>
        {message && <p className="text-sm text-slate-600">{message}</p>}
      </div>
    </form>
  );
}
