import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navigation({ scrolled, config, onToggleSidebar }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => {
    setMenuOpen(!menuOpen);
    if (onToggleSidebar) onToggleSidebar(!menuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-3 transition-all duration-500 ${
        scrolled
          ? "shadow-lg backdrop-blur-xl border-b border-white/10 bg-[#0a0f1c]"
          : "bg-[#0a0f1c]"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* --- Left: Logo + Mobile Toggle --- */}
        <div className="flex items-center gap-3">
          {/* 👇 Hamburger Icon (mobile only) */}
          <button
            onClick={handleToggle}
            className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer transition-all duration-500">
            <div className="w-12 h-12 flex items-center justify-center overflow-visible">
              <img
                src={config.logos.primary.src}
                alt={config.logos.primary.alt || config.bankName}
                className={`object-contain transition-transform duration-500 origin-center ${
                  scrolled
                    ? "scale-[1.4] group-hover:scale-[1.6] group-hover:rotate-6"
                    : "scale-[1.6] group-hover:scale-[1.8] group-hover:rotate-6"
                }`}
              />
            </div>
          </div>
        </div>

        {/* --- Nav Links --- */}
        <div className="hidden md:flex items-center gap-6">
          {["Products", "Business", "Wealth", "Insights", "Company"].map(
            (item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium text-white/80 hover:text-teal-300 transition-all duration-300 hover:scale-105 relative group"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {item}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-teal-500 to-blue-500 transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            )
          )}
        </div>

        {/* --- Buttons --- */}
        <div className="flex items-center gap-2">
          <button className="px-4 py-1.5 text-xs font-medium text-white/80 hover:text-teal-300 transition-all duration-300 hover:scale-105 rounded-md hover:bg-white/10">
            Sign In
          </button>
          <button className="relative px-4 py-2 text-xs font-semibold bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg shadow-md shadow-teal-500/30 hover:shadow-lg hover:shadow-teal-500/40 hover:scale-105 transition-all duration-300 overflow-hidden group">
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </nav>
  );
}
