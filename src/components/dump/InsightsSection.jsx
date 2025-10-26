import React from "react";

export function InsightsSection({ insights }) {
  return (
    <section id="insights" className="relative z-10 px-6 py-16 bg-white/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 reveal">
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 tracking-tight">Insights & Research</h2>
          <p className="text-sm text-slate-600 font-normal max-w-xl mx-auto">Market research, industry briefs, and playbooks.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {insights.map((item, i) => (
            <article key={i} className="glass rounded-xl p-5 hover:shadow-lg transition-all duration-300 border border-white/20 reveal">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-700">{item.tag}</span>
                <span className="text-xs text-slate-400">{item.source}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-600 mb-4">{item.excerpt}</p>
              <div className="flex items-center gap-3">
                <button className="px-3 py-2 text-xs font-semibold bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg shadow-sm">Read</button>
                <button className="px-3 py-2 text-xs font-medium glass rounded-lg border border-white/20">Download</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}