import React from "react";

export function ServicesSection({ services }) {
  return (
    <section id="business" className="relative z-10 px-6 py-16 reveal">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 tracking-tight">Comprehensive Banking Solutions</h2>
          <p className="text-sm text-slate-600 font-normal max-w-xl mx-auto">Serving individuals, businesses, and institutions worldwide</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <div key={i} className="glass rounded-xl p-6 hover:scale-105 hover:shadow-lg transition-all duration-400 group cursor-pointer border border-white/20">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={service.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2 tracking-tight">{service.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal mb-3">{service.desc}</p>
              <ul className="space-y-1.5 mb-4">
                {service.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-1.5 text-xs text-slate-600 font-normal">
                    <svg className="w-3 h-3 text-teal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full px-4 py-2 text-xs font-semibold bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">{service.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}