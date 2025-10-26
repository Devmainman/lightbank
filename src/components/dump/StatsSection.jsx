import React from "react";

export function StatsSection({ stats }) {
  return (
    <section className="relative z-10 px-6 py-16 bg-white/40 backdrop-blur-sm reveal">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group cursor-pointer">
              <p className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-xs font-semibold text-slate-700 mb-0.5">{stat.label}</p>
              <p className="text-xs text-slate-500 font-normal">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}