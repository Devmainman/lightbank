import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

export function PartnerTicker({ logos = [] }) {
  const trackRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2 || track.scrollWidth;

    tlRef.current = gsap.to(track, {
      x: -totalWidth,
      ease: "none",
      duration: Math.max(20, totalWidth / 50),
      repeat: -1,
    });

    const node = track;
    const handleEnter = () => tlRef.current?.pause();
    const handleLeave = () => tlRef.current?.resume();

    node.addEventListener("mouseenter", handleEnter);
    node.addEventListener("mouseleave", handleLeave);

    return () => {
      node.removeEventListener("mouseenter", handleEnter);
      node.removeEventListener("mouseleave", handleLeave);
      tlRef.current?.kill();
    };
  }, [logos]);

  const duplicated = [...logos, ...logos, ...logos];

  return (
    <div className="overflow-hidden relative py-12 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Subtle gradient overlays */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />
      
      {/* Decorative top border with gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      
      {/* Section header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Trusted by Industry Leaders
        </p>
      </motion.div>

      <div
        ref={trackRef}
        className="flex items-center gap-16 whitespace-nowrap will-change-transform"
        aria-hidden="false"
      >
        {duplicated.map((logo, i) => (
          <motion.div
            key={logo.name + "-" + i}
            className="flex items-center justify-center min-w-[140px] px-4 h-12 group cursor-pointer"
            title={logo.name}
            role="img"
            aria-label={logo.name}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <div className="relative">
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-teal-500/0 via-blue-500/20 to-teal-500/0 rounded-lg blur-xl opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              
              <img
                src={logo.src}
                alt={logo.name}
                className="relative h-10 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 filter grayscale group-hover:grayscale-0"
                onError={(e) => {
                  e.target.style.display = "none";
                  const fallback = e.target.nextSibling;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div
                className="hidden h-10 px-5 rounded-lg bg-gradient-to-br from-white to-gray-50 shadow-md border border-gray-200 text-xs font-bold text-slate-700 items-center justify-center group-hover:shadow-lg transition-shadow duration-300"
              >
                {logo.name}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Subtle animated background elements */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-teal-400/5 to-blue-400/5 rounded-full blur-2xl"
        animate={{
          x: [0, 20, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-32 h-32 bg-gradient-to-br from-purple-400/5 to-pink-400/5 rounded-full blur-2xl"
        animate={{
          x: [0, -20, 0],
          y: [0, 10, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// Demo component with mock logos
export default function PartnerTickerDemo() {
  const mockLogos = [
    { name: "Stripe", src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" },
    { name: "PayPal", src: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
    { name: "Visa", src: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" },
    { name: "Mastercard", src: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" },
    { name: "Square", src: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Square%2C_Inc.svg" },
    { name: "Plaid", src: "https://plaid.com/assets/img/plaid-logo.svg" },
  ];

  return (
    <div className="min-h-screen bg-white flex items-center">
      <div className="w-full">
        <PartnerTicker logos={mockLogos} />
      </div>
    </div>
  );
}