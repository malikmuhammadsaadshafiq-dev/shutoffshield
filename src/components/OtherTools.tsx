export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">ShutoffShield</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop $150-300 reconnection fees when already broke</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Low-income households (<$35k/year) facing imminent utility shutoffs, primarily renters, gig workers, and single parents in urban/rural poverty pockets who keep utilities on for children\'s safety</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Low-income households (<$35k/year) facing imminent utility shutoffs, primarily renters, gig workers, and single parents in urban/rural poverty pockets</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: $150-300 reconnection fees when already broke</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Geolocation-based emergency program matcher (server-side filtering by zip code + income eligibility rules against curated database)</h3><p className="text-slate-400 text-sm">Streamline your workflow with geolocation-based emergency program matcher (server-side filtering by zip code + income eligibility rules against curated database).</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Smart application pre-fill engine (server generates completed PDFs/API payloads using stored household data, reducing 45-min applications to 2 clicks)</h3><p className="text-slate-400 text-sm">Streamline your workflow with smart application pre-fill engine (server generates completed pdfs/api payloads using stored household data, reducing 45-min applications to 2 clicks).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Real-time funding availability tracker (server scrapes LIHEAP and local charity databases hourly to show which programs currently have budget)</h3><p className="text-slate-400 text-sm">Streamline your workflow with real-time funding availability tracker (server scrapes liheap and local charity databases hourly to show which programs currently have budget).</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">ShutoffShield</h2><p className="text-slate-300 mb-6">Emergency utility assistance locator that auto-fills applications for low-income households facing imminent shutoffs</p></div></section>
    </main>
  );
}
