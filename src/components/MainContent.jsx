import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, CreditCard, FileText, PiggyBank, Home, TrendingUp, Handshake, DollarSign, Shield, Headphones, Users, Heart, Fingerprint, Lock, BarChart3, ArrowRight, CheckCircle, LineChart, Star, ChevronDown, Wallet, ChevronLeft, ChevronRight, Play, Download, Zap, Globe, ShieldCheck, BadgeCheck } from 'lucide-react';

const AnimatedSection = ({ id, children, className = "" }) => {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};

const FloatingElement = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 3, repeat: Infinity, delay }}
  >
    {children}
  </motion.div>
);

const StarRating = ({ rating }) => {
  return (
    <div className="flex justify-center space-x-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "text-indigo-400 fill-indigo-400" : "text-slate-300"}
        />
      ))}
    </div>
  );
};

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const images = [
    {
      title: "Mobile Banking",
      desc: "Bank anywhere, anytime",
      icon: Smartphone,
      gradient: "from-indigo-50 to-purple-50",
      image: "https://images.unsplash.com/photo-1563017256-6a67ea6b8a66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Secure Payments",
      desc: "Protected transactions",
      icon: CreditCard,
      gradient: "from-purple-50 to-pink-50",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Smart Savings",
      desc: "Grow your wealth",
      icon: PiggyBank,
      gradient: "from-indigo-50 to-blue-50",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className={`absolute inset-0 bg-gradient-to-br ${images[currentIndex].gradient} backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center p-12 border border-slate-200/60 overflow-hidden`}
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 opacity-10">
            <img 
              src={images[currentIndex].image} 
              alt={images[currentIndex].title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="relative z-10 text-center"
          >
            {React.createElement(images[currentIndex].icon, {
              className: "w-32 h-32 text-indigo-500/60 mb-6",
              strokeWidth: 1
            })}
          </motion.div>
          <div className="relative z-10 text-center">
            <h3 className="text-2xl font-light text-slate-800 mb-2">{images[currentIndex].title}</h3>
            <p className="text-sm text-slate-600 font-light">{images[currentIndex].desc}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === currentIndex ? 'bg-indigo-500 w-8' : 'bg-slate-300 w-1.5'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const MainContent = ({ 
  isVisible, 
  activeTestimonial, 
  setActiveTestimonial, 
  openFaq, 
  setOpenFaq,
  testimonials,
  faqs 
}) => {
  return (
    <>
      {/* Smart Banking Section */}
      <AnimatedSection id="smart-banking" className="py-20 bg-white relative overflow-hidden">
        {/* Ambient gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(circle at 25% 35%, rgba(99,102,241,0.08), transparent 50%), radial-gradient(circle at 75% 65%, rgba(139,92,246,0.05), transparent 50%)",
          }}
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* Soft glow elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"
          animate={{ 
            x: [0, 30, 0], 
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <ImageCarousel />
            </div>

            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
                  <span className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse" />
                  <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                    Modern Banking
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mb-5 leading-tight tracking-tight">
                  Banking smarter is <span className="font-normal text-indigo-600">easier than ever.</span>
                </h2>
                <p className="text-base text-slate-600 mb-6 font-light leading-relaxed">
                  Unlock more benefits and rewards plus track your money in one app when you open a checking account.
                </p>
                <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-light mb-6 border border-indigo-100">
                  <BadgeCheck size={14} />
                  <span>Apply in minutes with just $25.</span>
                </div>
                <br />
                <motion.a 
                  href="https://m.prospectvirtualfinance.com/register" 
                  className="inline-flex items-center space-x-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg text-sm font-light tracking-wide hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Open a checking account</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Products Grid */}
      <AnimatedSection id="products" className="py-16 bg-slate-50/30 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: CreditCard, text: "Credit Cards", color: "text-indigo-600", bg: "bg-indigo-50", image: "💳" },
              { icon: FileText, text: "Checking", color: "text-indigo-600", bg: "bg-indigo-50", image: "📱" },
              { icon: PiggyBank, text: "Savings", color: "text-indigo-600", bg: "bg-indigo-50", image: "💰" },
              { icon: Wallet, text: "CD Accounts", color: "text-indigo-600", bg: "bg-indigo-50", image: "📈" },
              { icon: Home, text: "Mortgage", color: "text-indigo-600", bg: "bg-indigo-50", image: "🏠" },
              { icon: TrendingUp, text: "Investing", color: "text-indigo-600", bg: "bg-indigo-50", image: "⚡" }
            ].map((product, i) => (
              <motion.div
                key={i}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-200/60 transition-all cursor-pointer group relative overflow-hidden"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2, scale: 1.02 }}
              >
                {/* Background Emoji */}
                <div className="absolute -bottom-4 -right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {product.image}
                </div>
                
                <div className={`w-11 h-11 mx-auto mb-3 ${product.bg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform relative z-10`}>
                  <product.icon size={20} strokeWidth={1.5} className={product.color} />
                </div>
                <p className="text-xs font-light text-slate-700 text-center relative z-10">{product.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection id="values" className="py-20 bg-white relative overflow-hidden">
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            background: "radial-gradient(circle at 20% 80%, rgba(99,102,241,0.1), transparent 50%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-start">
            <div className="mb-12 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
                  <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                    Our Values
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mb-5 leading-tight tracking-tight">
                  Building Strength <br />
                  <span className="font-normal text-indigo-600">Together</span>
                </h2>
                <p className="text-base text-slate-600 mb-10 max-w-lg font-light leading-relaxed">
                  Prospect Virtual Finance Bank is a full-service financial partner committed to supporting you through every stage of your financial journey.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      icon: PiggyBank,
                      title: "Competitive Rates",
                      text: "Save smarter and borrow with confidence—featuring rates built to help you move ahead.",
                      color: "text-indigo-600",
                      bg: "bg-indigo-50",
                      emoji: "📊"
                    },
                    {
                      icon: Users,
                      title: "Client-First Focus",
                      text: "We prioritize you over profits—where your success always comes first.",
                      color: "text-indigo-600",
                      bg: "bg-indigo-50",
                      emoji: "👥"
                    },
                    {
                      icon: Heart,
                      title: "Community Driven",
                      text: "We invest in the neighborhoods we serve, supporting local growth and education.",
                      color: "text-indigo-600",
                      bg: "bg-indigo-50",
                      emoji: "🌱"
                    }
                  ].map((value, i) => (
                    <motion.div 
                      key={i} 
                      className="p-5 rounded-xl bg-white/70 backdrop-blur-sm border border-slate-200/60 hover:shadow-md transition-all group relative overflow-hidden"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 4, scale: 1.01 }}
                    >
                      {/* Background Emoji */}
                      <div className="absolute -right-4 -bottom-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                        {value.emoji}
                      </div>
                      
                      <div className="flex items-center mb-3 relative z-10">
                        <div className={`w-10 h-10 ${value.bg} rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform`}>
                          <value.icon size={18} strokeWidth={1.5} className={value.color} />
                        </div>
                        <h3 className="text-base font-normal text-slate-900">{value.title}</h3>
                      </div>
                      <p className="text-sm text-slate-600 font-light leading-relaxed relative z-10">{value.text}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="col-span-2 h-40 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl overflow-hidden relative border border-indigo-100">
                <img 
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/40"></div>
              </div>
              <div className="h-52 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl overflow-hidden relative border border-purple-100">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Financial growth"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/40"></div>
              </div>
              <div className="h-52 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-2xl overflow-hidden relative border border-blue-100">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Community support"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/40"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Savings Spotlight */}
      <AnimatedSection id="savings" className="py-20 bg-slate-50/30 relative overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{
            background: "radial-gradient(circle at 80% 20%, rgba(99,102,241,0.1), transparent 50%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-10 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
                  <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                    Our Top Product
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mt-3 mb-5 leading-tight tracking-tight">
                  High-Yield <span className="font-normal text-indigo-600">Savings Account</span>
                </h2>
                <p className="text-base text-slate-600 mb-6 font-light leading-relaxed">
                  Maximize your growth potential with an APY that beats the national average. Start earning more on your money, securely.
                </p>
                <ul className="space-y-2 mb-8">
                  {[
                    "No minimum balance required",
                    "Instantly accessible funds",
                    "FDIC insured up to the maximum limit"
                  ].map((item, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-center text-slate-700"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <CheckCircle className="text-indigo-500 mr-3 flex-shrink-0" size={18} strokeWidth={1.5} />
                      <span className="text-sm font-light">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.a 
                  href="https://m.prospectvirtualfinance.com/register" 
                  className="inline-flex items-center space-x-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg text-sm font-light hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Open Savings Account</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </motion.a>
              </motion.div>
            </div>

            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-200/60 relative overflow-hidden">
                  {/* Animated background elements */}
                  <motion.div 
                    className="absolute -top-10 -right-10 w-20 h-20 bg-indigo-100 rounded-full opacity-40"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <motion.div 
                    className="absolute -bottom-10 -left-10 w-16 h-16 bg-indigo-50 rounded-full opacity-40"
                    animate={{ scale: [1.2, 1, 1.2] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  />
                  
                  <div className="text-center relative z-10">
                    <motion.div 
                      className="text-6xl font-extralight text-indigo-600 mb-2"
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      4.50%
                    </motion.div>
                    <div className="text-lg font-light text-indigo-600 mb-8">APY*</div>
                    <div className="h-1 bg-indigo-500/30 rounded-full mb-10"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div 
                        className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 hover:scale-105 transition-transform"
                        whileHover={{ y: -2 }}
                      >
                        <div className="text-2xl font-light text-slate-900">$0</div>
                        <div className="text-xs text-slate-600 mt-1">Min Balance</div>
                      </motion.div>
                      <motion.div 
                        className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 hover:scale-105 transition-transform"
                        whileHover={{ y: -2 }}
                      >
                        <div className="text-2xl font-light text-slate-900">$0</div>
                        <div className="text-xs text-slate-600 mt-1">Monthly Fees</div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Banking Features */}
      <AnimatedSection id="accounts" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
              <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                Features
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mb-4 tracking-tight">
              Banking Built Around You
            </h2>
            <p className="text-center text-base text-slate-600 max-w-2xl mx-auto font-light">
              Everything you need to manage your finances with confidence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: DollarSign,
                title: "Zero Fees",
                text: "Keep more of your money with no monthly maintenance fees or hidden charges.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                emoji: "🎯"
              },
              {
                icon: Shield,
                title: "Advanced Security",
                text: "256-bit encryption and real-time fraud monitoring for your protection.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                emoji: "🛡️"
              },
              {
                icon: Smartphone,
                title: "Mobile Banking",
                text: "Manage finances on the go, deposit checks, and transfer funds instantly.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                emoji: "📱"
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                text: "Dedicated support available by phone, chat, and email, 365 days a year.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                emoji: "🌙"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-200/60 transition-all relative overflow-hidden group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                {/* Background Emoji */}
                <div className="absolute -bottom-2 -right-2 text-4xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {feature.emoji}
                </div>

                <div className={`w-12 h-12 mx-auto mb-4 ${feature.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform relative z-10`}>
                  <feature.icon size={22} strokeWidth={1.5} className={feature.color} />
                </div>
                <h3 className="text-sm font-normal text-slate-900 mb-2 relative z-10">{feature.title}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed relative z-10">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Investment Spotlight */}
      <AnimatedSection id="investments" className="py-20 bg-slate-50/30 relative overflow-hidden">
        {/* Background animation */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            background: "radial-gradient(circle at 60% 40%, rgba(99,102,241,0.1), transparent 50%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
              <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                Grow Your Wealth
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mt-3 mb-4 tracking-tight">
              Intelligent Investing, <span className="font-normal text-indigo-600">Simplified</span>
            </h2>
            <p className="text-base text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
              State-of-the-art tools and personalized guidance to help you build a robust financial future.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Diversified Options",
                text: "Access global stocks, bonds, mutual funds, ETFs, and retirement accounts.",
                emoji: "🌍"
              },
              {
                icon: Handshake,
                title: "Wealth Advisors",
                text: "Personalized strategies from dedicated advisors who understand your goals.",
                emoji: "🤝"
              },
              {
                icon: DollarSign,
                title: "Competitive Fees",
                text: "Keep returns high with low commissions and transparent pricing.",
                emoji: "💸"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                className="p-7 bg-white rounded-xl shadow-sm border-t-2 border-indigo-500 hover:shadow-md transition-all relative overflow-hidden group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                {/* Background Emoji */}
                <div className="absolute -bottom-4 -right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {feature.emoji}
                </div>

                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                  <feature.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-normal text-slate-900 mb-2 relative z-10">{feature.title}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed relative z-10">{feature.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.button 
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg text-sm font-light hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Explore Investment Platforms</span>
              <LineChart size={16} strokeWidth={1.5} />
            </motion.button>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection id="testimonials" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <motion.h2 
            className="text-4xl sm:text-5xl font-light text-center text-slate-900 mb-12 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What Our Clients Say
          </motion.h2>

          <div className="relative max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-slate-50/50 rounded-3xl p-10 md:p-12 shadow-sm border border-slate-200/60 relative overflow-hidden"
              >
                {/* Background pattern */}
                <motion.div 
                  className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full -translate-y-16 translate-x-16 opacity-50"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-50 rounded-full translate-y-12 -translate-x-12 opacity-50"
                  animate={{ scale: [1.1, 1, 1.1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
                
                <div className="relative z-10">
                  <StarRating rating={testimonials[activeTestimonial].rating} />
                  <div className="text-5xl text-indigo-200 mb-4 font-light">"</div>
                  <p className="text-base md:text-lg text-slate-700 mb-5 leading-relaxed font-light italic">
                    {testimonials[activeTestimonial].text}
                  </p>
                  <p className="text-sm text-indigo-600 font-light">
                    {testimonials[activeTestimonial].author}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeTestimonial ? 'bg-indigo-600 w-6' : 'bg-slate-300 w-1.5'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Security Section */}
      <AnimatedSection id="security" className="py-20 bg-slate-50/30 relative overflow-hidden">
        {/* Background animation */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{
            background: "radial-gradient(circle at 40% 60%, rgba(99,102,241,0.1), transparent 50%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 backdrop-blur-sm rounded-full border border-indigo-100 mb-6">
              <span className="text-[10px] font-light tracking-widest text-indigo-600/80 uppercase">
                Security First
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-light text-slate-900 mb-4 tracking-tight">
              Unwavering Security, Built on <span className="font-normal text-indigo-600">Trust</span>
            </h2>
            <p className="text-base text-slate-600 font-light">
              We use cutting-edge technology to keep your money and data safe, 24/7.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Fingerprint,
                title: "Biometric Access",
                text: "Use Face ID or fingerprint recognition for secure, fast login to your mobile app.",
                emoji: "👆"
              },
              {
                icon: Lock,
                title: "Instant Card Lock",
                text: "Misplaced your card? Instantly freeze it from your mobile app.",
                emoji: "❄️"
              },
              {
                icon: BarChart3,
                title: "Fraud Protection",
                text: "AI monitors every transaction in real-time, alerting you to suspicious activity.",
                emoji: "🤖"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                className="p-7 bg-white rounded-xl shadow-sm border-t-2 border-indigo-500 hover:shadow-md transition-all relative overflow-hidden group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                {/* Background Emoji */}
                <div className="absolute -bottom-4 -right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {feature.emoji}
                </div>

                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                  <feature.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-normal text-slate-900 mb-2 relative z-10">{feature.title}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed relative z-10">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Mobile App CTA */}
      <AnimatedSection id="mobile-app" className="py-20 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <motion.div 
            className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full"
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-10 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-5 border border-white/20">
                  <Smartphone size={14} strokeWidth={1.5} />
                  <span className="font-light text-xs tracking-widest uppercase">Award-Winning App</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-light mb-5 tracking-tight">
                  Bank Smarter with Our Mobile App
                </h2>
                <p className="text-base text-indigo-100 mb-8 leading-relaxed font-light">
                  Download the Prospect Virtual Finance Bank app to manage your money anytime, anywhere. Deposit checks, pay bills, and track investments seamlessly.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button 
                    className="flex items-center justify-center space-x-3 px-5 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl text-xs font-light hover:bg-white/15 transition-colors shadow-lg hover:shadow-xl border border-white/20"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-left">
                      <div className="text-[9px] tracking-wide">Download on the</div>
                      <div className="text-sm font-light">App Store</div>
                    </div>
                  </motion.button>
                  <motion.button 
                    className="flex items-center justify-center space-x-3 px-5 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl text-xs font-light hover:bg-white/15 transition-colors shadow-lg hover:shadow-xl border border-white/20"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-left">
                      <div className="text-[9px] tracking-wide">GET IT ON</div>
                      <div className="text-sm font-light">Google Play</div>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative w-56 h-56 lg:w-72 lg:h-72">
                <motion.div 
                  className="w-full h-full bg-white/10 backdrop-blur-sm rounded-full border-2 border-white/20 flex items-center justify-center"
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Smartphone className="w-28 h-28 lg:w-36 lg:h-36 text-white/80" strokeWidth={1} />
                </motion.div>
                
                {/* Floating notification dots */}
                <motion.div 
                  className="absolute top-8 right-8 w-3 h-3 bg-green-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute bottom-12 left-10 w-2 h-2 bg-blue-400 rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection id="faq" className="py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10">
          <motion.h2 
            className="text-4xl sm:text-5xl font-light text-center text-slate-900 mb-12 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            FAQ - Common Questions
          </motion.h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i} 
                className="bg-slate-50/50 rounded-2xl shadow-sm overflow-hidden border border-slate-200/60 hover:shadow-md transition-all"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-5 text-left hover:bg-white transition-colors"
                >
                  <span className="font-normal text-sm text-slate-900 pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown
                      className="flex-shrink-0 text-indigo-600"
                      size={18}
                      strokeWidth={1.5}
                    />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 text-slate-600 text-sm font-light leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-white/3 rounded-full"
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-light mb-5 tracking-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="text-base text-indigo-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Join millions who trust Prospect Virtual Finance Bank for their financial future. Open an account in minutes.
            </p>
            <motion.button 
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-white text-indigo-600 rounded-full text-sm font-light shadow-2xl hover:shadow-3xl transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Get Started Today</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default MainContent;