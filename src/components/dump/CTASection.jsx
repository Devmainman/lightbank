import React from "react";

export function CTASection({ config }) {
  return (
    <section className="relative z-10 px-6 py-16 reveal">
      <div className="max-w-4xl mx-auto">
        <div className="relative glass rounded-2xl p-8 text-center shadow-xl border border-white/20 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-teal-500/5 via-blue-500/5 to-purple-500/5 -z-10" />
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-teal-400/15 to-blue-500/15 rounded-full blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-br from-purple-400/15 to-rose-500/15 rounded-full blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 tracking-tight">Ready to Transform Your Banking Experience?</h2>
            <p className="text-sm text-slate-600 font-normal mb-6 max-w-xl mx-auto leading-relaxed">Join millions of customers who trust {config.bankName || "our bank"} for their personal and business banking needs. Get started in minutes with our streamlined onboarding process.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="relative px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-semibold rounded-lg shadow-lg shadow-teal-500/30 hover:shadow-teal-500/40 hover:scale-105 transition-all duration-300 overflow-hidden group">
                <span className="relative z-10">Open Free Account</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <button className="px-6 py-3 glass text-slate-600 text-xs font-semibold rounded-lg hover:shadow-md hover:scale-105 transition-all duration-300 border border-white/30">Schedule Demo</button>
              <button className="px-6 py-3 glass text-slate-600 text-xs font-semibold rounded-lg hover:shadow-md hover:scale-105 transition-all duration-300 border border-white/30">Contact Sales</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}