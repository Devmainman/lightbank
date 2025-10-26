import React from "react";

export function BackgroundElements({ mousePosition }) {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10">
      <svg className="absolute -left-40 -top-20 w-[640px] h-[640px] opacity-10" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="300" r="220" fill="url(#g1)"></circle>
      </svg>

      <div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-teal-400/15 to-blue-500/15 blur-3xl animate-[float_8s_ease-in-out_infinite] transition-all duration-1000"
        style={{ top: `${20 + mousePosition.y * 0.008}%`, left: `${10 + mousePosition.x * 0.008}%` }}
      />
      <div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-purple-400/12 to-pink-500/12 blur-3xl animate-[float_10s_ease-in-out_infinite] transition-all duration-1000"
        style={{ bottom: `${10 + mousePosition.y * 0.005}%`, right: `${10 + mousePosition.x * 0.005}%` }}
      />

      <div className="absolute inset-0 opacity-6">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.12)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_40%,black_30%,transparent_100%)]" />
      </div>
    </div>
  );
}