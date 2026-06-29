import React, { useState } from 'react';
import api from '../lib/api';

export default function Chat() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setAnswer(null);
    try {
      const res = await api.post('/assistant/chat', { question });
      setAnswer(res.data.answer || JSON.stringify(res.data));
    } catch (err: any) {
      setAnswer(err?.response?.data || err.message || 'AI request failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">AI Assistant Chat</h2>
      <form onSubmit={ask} className="mt-4 space-y-3">
        <textarea value={question} onChange={(e) => setQuestion(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" rows={4} placeholder="Ask about creating an Income Certificate..." />
        <div className="flex items-center gap-3">
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">{loading ? 'Asking...' : 'Ask'}</button>
          {answer && <span className="text-sm text-slate-600">Answer received</span>}
        </div>
      </form>

      {answer && (
        <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700">
          {answer}
        </div>
      )}
    </div>
  );
}
