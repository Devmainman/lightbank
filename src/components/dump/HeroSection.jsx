// src/components/HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";

export function HeroSection({ config, stats }) {
  return (
    <section className="relative z-10 px-6 pt-28 pb-16 overflow-hidden">
      {/* Enhanced Background with Animated Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-teal-50" />
      
      {/* Animated Mesh Gradient Overlay */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Gradient Orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-[420px] h-[420px] bg-gradient-to-br from-teal-300/20 to-blue-400/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[260px] h-[260px] bg-gradient-to-tr from-purple-300/10 to-teal-300/10 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-teal-400/40 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge with Enhanced Animation */}
            <motion.div
              className="inline-flex items-center gap-1.5 px-3 py-1 glass rounded-full text-xs font-medium text-teal-600 shadow-sm border border-teal-500/15 backdrop-blur-md relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.span
                className="w-1.5 h-1.5 bg-teal-500 rounded-full relative z-10"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="relative z-10">Trusted by 2M+ customers worldwide</span>
            </motion.div>

            {/* Heading with Letter Animation */}
            <motion.h1
              className="text-3xl lg:text-4xl font-bold text-slate-900 leading-snug tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              The Future of
              <motion.span
                className="block bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mt-1 relative"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Digital Banking
                {/* Sparkle Effect */}
                <motion.div
                  className="absolute -top-2 -right-2 w-2 h-2"
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <svg className="w-full h-full text-teal-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
                  </svg>
                </motion.div>
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-sm text-slate-600 leading-relaxed font-normal max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Empower your finances with fast global payments, real-time insights, and powerful tools for
              individuals and businesses — all in one smart platform.
            </motion.p>

            {/* Trust Indicators with Stagger Animation */}
            <motion.div
              className="flex items-center gap-4 text-xs text-slate-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {[
                { 
                  icon: <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />,
                  text: "Bank-level security"
                },
                { 
                  icon: <><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></>,
                  text: "FDIC insured"
                },
                { 
                  icon: <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />,
                  text: "Instant transfers"
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center gap-1 group cursor-pointer"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.svg
                    className="w-4 h-4 text-teal-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.svg>
                  <span className="group-hover:text-teal-600 transition-colors">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons with Ripple Effect */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                className="relative px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-semibold rounded-lg shadow-lg shadow-teal-500/30 overflow-hidden group"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(20, 184, 166, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 0%", "200% 200%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <span className="relative z-10 flex items-center justify-center gap-1.5">
                  Get Started
                  <motion.svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </motion.svg>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                className="relative px-6 py-3 glass text-slate-600 text-xs font-semibold rounded-lg border border-white/30 backdrop-blur-md overflow-hidden group"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-teal-50 to-blue-50 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">Explore Features</span>
              </motion.button>
            </motion.div>

            {/* Stats with Enhanced Cards */}
            <motion.div
              className="grid grid-cols-2 gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {stats.slice(0, 2).map((stat, i) => (
                <motion.div
                  key={i}
                  className="relative text-center bg-white/70 rounded-lg shadow-sm p-3 backdrop-blur-sm overflow-hidden group cursor-pointer"
                  whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {/* Gradient border effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{
                      background: "linear-gradient(135deg, rgba(20, 184, 166, 0.1), rgba(59, 130, 246, 0.1))",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.p
                    className="text-lg font-bold text-slate-900 relative z-10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1, type: "spring" }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-xs font-medium text-slate-600 relative z-10">{stat.label}</p>
                  
                  {/* Corner accent */}
                  <motion.div
                    className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-teal-400/20 to-transparent rounded-bl-lg"
                    initial={{ scale: 0, rotate: 0 }}
                    whileHover={{ scale: 1, rotate: 180 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE – Banking Image and Floating Cards */}
          <div className="relative flex flex-col items-center justify-center min-h-[420px] gap-8">
            {/* Banking Image */}
            <motion.div
              className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <motion.div
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </motion.div>
                  <h3 className="font-bold text-lg mb-2">Digital Banking</h3>
                  <p className="text-sm opacity-90">Secure • Fast • Reliable</p>
                </div>
              </div>
              
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>

            {/* Floating Feature Cards */}
            <FloatingFeatureCards />
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Floating Feature Cards ----
function FloatingFeatureCards() {
  const features = [
    {
      title: "Instant Payments",
      desc: "Send and receive money across borders in seconds.",
      gradient: "from-teal-500 to-blue-500",
      icon: (
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      ),
      delay: 0,
      rotation: -2,
    },
    {
      title: "Smart Analytics",
      desc: "Track spending, insights, and growth with AI-powered tools.",
      gradient: "from-purple-500 to-indigo-500",
      icon: (
        <path d="M4 12h16M4 8h16M4 16h16" strokeLinecap="round" strokeLinejoin="round" />
      ),
      delay: 0.2,
      rotation: 2,
    },
    {
      title: "Business Banking",
      desc: "All-in-one tools for invoices, payroll, and multi-user accounts.",
      gradient: "from-pink-500 to-orange-400",
      icon: (
        <path d="M3 10h18M6 10V6h12v4M4 10v8h16v-8" strokeLinecap="round" strokeLinejoin="round" />
      ),
      delay: 0.4,
      rotation: -1,
    },
  ];

  return (
    <div className="relative w-[320px] h-[360px]">
      {/* Enhanced Decorative Elements */}
      <motion.div
        className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-teal-400/20 to-blue-400/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
          x: [0, 10, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <motion.line
          x1="50%"
          y1="10%"
          x2="50%"
          y2="90%"
          stroke="url(#gradient1)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 2, delay: 1 }}
        />
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(20, 184, 166)" stopOpacity="0" />
            <stop offset="50%" stopColor="rgb(20, 184, 166)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="rgb(20, 184, 166)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      
      {features.map((feature, i) => (
        <motion.div
          key={i}
          initial={{ y: 30, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, -8, 0],
            opacity: 1,
            rotate: feature.rotation,
          }}
          transition={{
            y: {
              duration: 4 + i,
              repeat: Infinity,
              delay: feature.delay,
              ease: "easeInOut",
            },
            opacity: {
              duration: 0.6,
              delay: feature.delay,
            },
            rotate: {
              duration: 0.6,
              delay: feature.delay,
            },
          }}
          whileHover={{
            scale: 1.08,
            rotate: 0,
            zIndex: 100,
            transition: {
              type: "spring",
              stiffness: 400,
              damping: 17,
            },
          }}
          className="absolute left-1/2 -translate-x-1/2 w-60 p-4 rounded-2xl bg-white/50 border border-white/40 shadow-xl backdrop-blur-xl cursor-pointer group"
          style={{
            top: `${i * 90}px`,
            zIndex: features.length - i,
          }}
        >
          {/* Glow effect on hover */}
          <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 blur-xl`}
            transition={{ duration: 0.3 }}
          />

          <motion.div
            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-3 shadow-md relative overflow-hidden`}
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            {/* Pulse effect */}
            <motion.div
              className="absolute inset-0 bg-white/30 rounded-lg"
              animate={{
                scale: [1, 1.5],
                opacity: [0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <svg className="w-5 h-5 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              {feature.icon}
            </svg>
          </motion.div>
          
          <h3 className="text-sm font-semibold text-slate-900">{feature.title}</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feature.desc}</p>
          
          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
            style={{ pointerEvents: "none" }}
          />

          {/* Corner decoration */}
          <motion.div
            className="absolute bottom-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100"
            initial={{ scale: 0, rotate: 0 }}
            whileHover={{ scale: 1, rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <svg className={`w-full h-full bg-gradient-to-br ${feature.gradient} bg-clip-text text-transparent`} fill="currentColor" viewBox="0 0 24 24" opacity="0.3">
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// Demo wrapper with mock data
export default function HeroDemo() {
  const mockStats = [
    { value: "$50B+", label: "Transaction Volume" },
    { value: "150+", label: "Countries Supported" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.7);
        }
      `}</style>
      <HeroSection config={{}} stats={mockStats} />
    </div>
  );
}