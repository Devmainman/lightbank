import React, { useState, useEffect } from "react";
import { useBankConfig } from "../hooks/useBankConfig";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { PartnerTicker } from "./PartnerTicker";
import { BackgroundElements } from "./BackgroundElements";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { ServicesSection } from "./ServicesSection";
import { InsightsSection } from "./InsightsSection";
import { StatsSection } from "./StatsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";
import { LoadingState } from "./LoadingState";
import { stats, features, services, tickerLogos } from "../data/constants";

export default function BankingLandingPage() {
  const { config, loading } = useBankConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState(0);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Small Business Owner",
      text: `${config.bankName || "Our bank"}'s business solutions helped us scale efficiently. The instant payment processing is game-changing.`,
      company: "Tech Startup",
    },
    {
      name: "Michael Rodriguez",
      role: "Financial Advisor",
      text: `The investment tools and real-time analytics provide insights I couldn't find elsewhere in digital banking.`,
      company: "Wealth Management",
    },
    {
      name: "Emma Thompson",
      role: "Freelance Designer",
      text: `Finally, a bank that understands the needs of modern creatives. The fee-free structure saves me hundreds monthly.`,
      company: "Creative Studio",
    },
  ];

  const insights = [
    {
      title: "Global Markets Outlook — Q3 2025",
      excerpt: "Institutional outlook on interest rate cycles, FX pressure points and opportunities for corporate treasuries.",
      tag: "Markets",
      source: `${config.bankName || "Bank"} Research`,
    },
    {
      title: "Embedded Finance: Payments + Platforms",
      excerpt: "How platforms can embed payments to improve conversion and lifetime value — implementation playbook.",
      tag: "Payments",
      source: "Industry Brief",
    },
    {
      title: "Corporate Treasury Strategies",
      excerpt: "Practical approaches to liquidity, FX hedging and cross-border payroll for mid-market firms.",
      tag: "Treasury",
      source: "Wealth Insights",
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);

    const cardInterval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 3);
    }, 3400);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(cardInterval);
    };
  }, []);

  useScrollReveal(".reveal", { staggerDelay: 0.03 });

  if (loading) {
    return <LoadingState config={config} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-teal-50/30 overflow-x-hidden text-xs antialiased relative">
      <BackgroundElements mousePosition={mousePosition} />
      
      <Navigation scrolled={scrolled} config={config} />
      
      <HeroSection config={config} stats={stats} />
      
      <section className="relative z-10 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 text-center">Trusted by Industry Leaders</h3>
          <PartnerTicker logos={tickerLogos} />
        </div>
      </section>

      <FeaturesSection features={features} />
      <ServicesSection services={services} />
      <InsightsSection insights={insights} />
      <StatsSection stats={stats} />
      <TestimonialsSection testimonials={testimonials} config={config} activeCard={activeCard} />
      <CTASection config={config} />
      <Footer config={config} />
    </div>
  );
}