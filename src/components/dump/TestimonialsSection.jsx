import React from "react";

export function TestimonialsSection({ testimonials, config, activeCard }) {
  return (
    <section id="wealth" className="relative z-10 px-6 py-16 bg-white/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 reveal">
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 tracking-tight">Trusted by Professionals</h2>
          <p className="text-sm text-slate-600 font-normal max-w-xl mx-auto">See why businesses and individuals choose {config.bankName || "our bank"}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((testimonial, i) => (
            <div key={i} className={`glass rounded-xl p-6 border border-white/20 hover:scale-105 transition-all duration-500 reveal ${activeCard === i ? "shadow-lg scale-105" : "shadow-md"}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white font-semibold text-sm shadow-md">{testimonial.name.charAt(0)}</div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-xs text-slate-500 font-normal">{testimonial.role}</p>
                  <p className="text-xs text-slate-400 font-normal">{testimonial.company}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}