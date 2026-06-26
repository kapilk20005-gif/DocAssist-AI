import Chat from '../components/Chat';

export default function AssistantPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">AI Assistant</h1>
        <p className="mt-2 text-sm text-slate-600">Ask questions about document requirements, schemes, or the application process.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Recent Questions</h2>
          <ul className="mt-4 space-y-4 text-sm text-slate-700">
            <li>How can I create an Income Certificate?</li>
            <li>What documents are required for PM Awas Yojana?</li>
            <li>I am a BCA student. What documents should I have?</li>
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">AI Guidance</h2>
          <div className="mt-4 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-700">
              Use the chat interface to get personalized guidance, missing documents, official portals, and step-by-step instructions.
            </p>
            <div className="mt-3">
              {/* Chat component inserted */}
            </div>
          </div>
        </section>
      </div>
      <div className="mt-6">
        <Chat />
      </div>
    </div>
  );
}
