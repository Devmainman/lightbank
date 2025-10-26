import React from "react";
import { motion } from "framer-motion";
import { CreditCard, Wallet, PiggyBank, TrendingUp, ArrowUpRight, MoreVertical } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { value: "$50B+", label: "Transaction Volume" },
    { value: "150+", label: "Countries Supported" },
  ];

  const features = [
    { icon: TrendingUp, text: "Money Transfer" },
    { icon: Wallet, text: "Withdraw" },
    { icon: PiggyBank, text: "Bank Deposit" },
    { icon: CreditCard, text: "Online Payment" },
  ];

  return (
    <section className="relative z-10 px-6 pt-24 pb-36 overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-slate-950 via-indigo-950/90 to-slate-950">
      {/* Ambient gradient overlay */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 25% 35%, rgba(99,102,241,0.15), transparent 50%), radial-gradient(circle at 75% 65%, rgba(139,92,246,0.1), transparent 50%)",
        }}
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {/* Soft glow elements */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"
        animate={{ 
          x: [0, 30, 0], 
          y: [0, -20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
        animate={{ 
          x: [0, -20, 0],
          y: [0, 15, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Refined badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-light tracking-widest text-indigo-200/80 uppercase">
                Welcome to Prospect Virtual
              </span>
            </motion.div>

            {/* Refined heading with better hierarchy */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white/95 leading-tight tracking-tight">
                Prospect Virtual
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extralight bg-gradient-to-r from-indigo-200 via-indigo-300 to-purple-200 bg-clip-text text-transparent">
                Finance Bank
              </h2>
            </div>

            <p className="text-sm text-slate-300/70 leading-relaxed max-w-lg font-light tracking-wide">
              Simplify your financial journey with modern, secure, and seamless
              digital banking that adapts to your goals.
            </p>

            {/* Refined CTA */}
            <motion.a
              href="https://m.prospectvirtualfinance.com/register"
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-xl text-white font-light text-xs tracking-wider uppercase rounded-lg border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Open a New Account
              <motion.span
                className="w-1 h-1 bg-indigo-300 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.a>

            {/* Refined stats */}
            <motion.div 
              className="grid grid-cols-2 gap-4 pt-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="group p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  whileHover={{ y: -2 }}
                >
                  <p className="text-xl font-extralight text-white/90 mb-1">{s.value}</p>
                  <p className="text-[10px] font-light tracking-wider text-slate-400/70 uppercase">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Floating Dashboard Mockup */}
          <div className="relative mt-9 h-[600px] perspective-1000">
            {/* Main Dashboard Card - Floating */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-[420px] -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                rotateY: 0,
                y: [0, -10, 0],
              }}
              transition={{ 
                opacity: { duration: 0.8, delay: 0.3 },
                scale: { duration: 0.8, delay: 0.3 },
                rotateY: { duration: 0.8, delay: 0.3 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Glow effect behind dashboard */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-3xl rounded-3xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Main Dashboard */}
              <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg" />
                      <div>
                        <p className="text-xs font-light text-white/90">Main Account</p>
                        <p className="text-[10px] text-white/40">****3847</p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: [0, 90, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                    >
                      <MoreVertical className="w-5 h-5 text-white/40" />
                    </motion.div>
                  </div>
                </div>

                {/* Balance Section */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <p className="text-[10px] text-white/40 uppercase tracking-wider font-light">Available Balance</p>
                    <p className="text-3xl font-light text-white/90">$XX,XXX.XX</p>
                  </div>

                  {/* Chart */}
                  <div className="h-32 flex items-end gap-1.5 pt-4">
                    {[40, 60, 45, 70, 55, 80, 65, 85, 70, 90, 75, 95].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-indigo-500/60 to-indigo-400/40 rounded-t"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          delay: 0.6 + i * 0.05,
                          duration: 0.6,
                          ease: "easeOut"
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="p-6 pt-2 grid grid-cols-4 gap-3">
                  {features.map((item, i) => (
                    <motion.div
                      key={i}
                      className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center gap-2 border border-white/10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      <item.icon className="w-5 h-5 text-indigo-300/70" />
                    </motion.div>
                  ))}
                </div>

                {/* Transaction List Preview */}
                <div className="px-6 pb-6 space-y-2">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider font-light mb-3">Recent Transactions</p>
                  {[
                    { name: "Transfer", time: "Today" },
                    { name: "Payment", time: "Yesterday" },
                    { name: "Deposit", time: "2 days ago" }
                  ].map((tx, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center justify-between p-3 bg-white/5 rounded-xl"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white/10 rounded-lg" />
                        <div className="space-y-1">
                          <p className="text-xs text-white/80 font-light">{tx.name}</p>
                          <p className="text-[10px] text-white/40">{tx.time}</p>
                        </div>
                      </div>
                      <p className="text-xs text-white/60">$XXX.XX</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Card 1 - Top Left */}
            <motion.div
              className="absolute top-8 left-4 w-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-xl"
              initial={{ opacity: 0, x: -50, rotateZ: -5 }}
              animate={{ 
                opacity: 0.7, 
                x: 0,
                y: [0, -15, 0],
                rotateZ: [-5, -3, -5]
              }}
              transition={{
                opacity: { delay: 0.5, duration: 0.8 },
                x: { delay: 0.5, duration: 0.8 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotateZ: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-indigo-300/70" />
                  <p className="text-[10px] text-white/60 uppercase tracking-wider font-light">Virtual Card</p>
                </div>
                <p className="text-lg font-light text-white/80">•••• •••• •••• 3847</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] text-white/40 mb-1">EXPIRES</p>
                    <p className="text-xs text-white/70 font-light">12/26</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 mb-1">CVV</p>
                    <p className="text-xs text-white/70 font-light">•••</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 2 - Bottom Right */}
            <motion.div
              className="absolute bottom-16 right-8 w-52 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-xl"
              initial={{ opacity: 0, x: 50, rotateZ: 5 }}
              animate={{ 
                opacity: 0.8, 
                x: 0,
                y: [0, 12, 0],
                rotateZ: [5, 3, 5]
              }}
              transition={{
                opacity: { delay: 0.7, duration: 0.8 },
                x: { delay: 0.7, duration: 0.8 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                rotateZ: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-20 bg-white/20 rounded" />
                  <ArrowUpRight className="w-4 h-4 text-green-400/70" />
                </div>
                <div className="h-6 w-32 bg-gradient-to-r from-white/30 to-white/20 rounded" />
                <div className="flex items-end gap-1 h-12">
                  {[60, 45, 70, 55, 80, 65].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-green-500/50 to-green-400/30 rounded-t"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{
                        delay: 1 + i * 0.05,
                        duration: 0.5
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;