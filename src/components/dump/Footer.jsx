import React from "react";

export function Footer({ config }) {
  return (
    <footer className="relative z-10 px-6 py-8 bg-slate-900/95 backdrop-blur-sm text-white border-t border-white/10 reveal">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
        {/* --- Brand Column --- */}
        <div>
          <div className="flex items-center gap-2">
            
              <img
                src={config.logos.primary.src}
                alt={config.logos.primary.alt || config.bankName}
                className="w-12 h-12 object-contain scale-[1.6] origin-center transition-transform duration-300 group-hover:scale-[1.8]"
                />

          </div>

          <p className="text-xs text-slate-400 font-normal mb-3">
            {config.bankTagline || "The future of digital banking, today."}
          </p>

          <div className="flex items-center gap-2">
            {["App Store", "Google Play"].map((store, i) => (
              <button
                key={i}
                className="px-2 py-1 text-xs bg-white/10 rounded hover:bg-white/20 transition-colors"
              >
                {store}
              </button>
            ))}
          </div>
        </div>

        {/* --- Quick Links --- */}
        {[
          {
            title: "Products",
            links: [
              "Personal Banking",
              "Business Accounts",
              "Wealth Management",
              "Credit Cards",
              "Loans",
            ],
          },
          {
            title: "Company",
            links: [
              "About Us",
              "Careers",
              "Leadership",
              "Press",
              "Sustainability",
            ],
          },
          {
            title: "Support",
            links: [
              "Help Center",
              "Contact Us",
              "Security",
              "Compliance",
              "Legal",
            ],
          },
        ].map((section, i) => (
          <div key={i}>
            <h3 className="text-xs font-semibold mb-3 tracking-tight">
              {section.title}
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-400 font-normal">
              {section.links.map((link, j) => (
                <li key={j}>
                  <a
                    href="#"
                    className="hover:text-teal-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* --- Bottom Row --- */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs font-normal text-slate-400">
          &copy; 2025 {config.bankName || ""}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          {[
            {
              icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
              name: "Facebook",
            },
            {
              icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
              name: "Twitter",
            },
            {
              icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2",
              name: "LinkedIn",
            },
          ].map((social, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110"
              aria-label={social.name}
            >
              <svg
                className="w-3.5 h-3.5 text-slate-400 hover:text-teal-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
