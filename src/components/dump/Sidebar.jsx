import React, { useState } from "react";
import {
  Home,
  Layers,
  Briefcase,
  Users,
  Settings,
  X,
  Menu,
} from "lucide-react";

export function Sidebar({ config, open, setOpen }) {
  const [active, setActive] = useState("Overview");

  const navItems = [
    { name: "Overview", icon: Home },
    { name: "Products", icon: Layers },
    { name: "Business", icon: Briefcase },
    { name: "Wealth", icon: Users },
    { name: "Company", icon: Settings },
  ];

  return (
    <>
      {/* Toggle Button (mobile) */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-[60] p-2 bg-[#0a0f1c]/90 backdrop-blur-md border border-white/10 text-white rounded-lg md:hidden shadow-md hover:scale-105 transition-all"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Overlay (mobile background blur when open) */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 md:hidden z-40 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 md:w-60 bg-[#0a0f1c]/95 backdrop-blur-xl border-r border-white/10 text-white z-50 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? "translate-x-0" : "-translate-x-full"
        } shadow-lg shadow-black/40`}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
          <img
            src={config?.logos?.primary?.src}
            alt={config?.bankName}
            className="w-12 h-12 object-contain drop-shadow-lg"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide">
              {config?.bankName}
            </span>
            <span className="text-[11px] text-white/50">
              {config?.bankTagline || "Digital Banking"}
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1 px-4 py-6">
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setActive(name)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${
                active === name
                  ? "bg-gradient-to-r from-teal-500/30 to-blue-500/30 text-white shadow-inner shadow-teal-500/20"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon
                size={16}
                className={`${
                  active === name ? "text-teal-400" : "text-white/60"
                }`}
              />
              {name}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
