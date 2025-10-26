import React from 'react';
import { Laptop, Shield, Zap, Bell, CreditCard, BarChart, Download, CheckCircle } from 'lucide-react';

const OnlineBanking = ({ isVisible }) => {
  const features = [
    {
      icon: CreditCard,
      title: "Bill Pay",
      description: "Pay bills automatically or on your schedule",
      benefits: ["One-time or recurring payments", "Payment scheduling", "E-bill management"]
    },
    {
      icon: BarChart,
      title: "Account Management",
      description: "Complete control over your finances",
      benefits: ["Real-time balances", "Transaction history", "Account transfers"]
    },
    {
      icon: Zap,
      title: "Quick Transfers",
      description: "Move money instantly between accounts",
      benefits: ["Internal transfers", "External accounts", "Zelle® integration"]
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Stay informed with custom notifications",
      benefits: ["Low balance alerts", "Large transactions", "Security notifications"]
    }
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: "256-bit Encryption",
      description: "Military-grade security for all your transactions"
    },
    {
      icon: CheckCircle,
      title: "Multi-factor Authentication",
      description: "Extra layer of protection for your account"
    },
    {
      icon: Bell,
      title: "Fraud Monitoring",
      description: "24/7 monitoring for suspicious activity"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full mb-6 border border-indigo-100">
            <Laptop size={14} strokeWidth={1.5} />
            <span className="font-light text-xs tracking-widest uppercase">Digital Banking</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Online <span className="font-normal text-indigo-600">Banking</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Bank securely from anywhere with our comprehensive online banking platform. 
            Manage accounts, pay bills, transfer money, and more - all in one place.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <feature.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{feature.description}</p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Security Section */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Bank with Confidence</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-500/10 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-normal text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-600 font-light">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-600 py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h2 className="text-3xl font-light text-white mb-6">Ready to Get Started?</h2>
          <p className="text-indigo-100 mb-8 text-sm font-light leading-relaxed max-w-2xl mx-auto">
            Access your accounts online today. It's secure, easy, and available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl text-sm font-light hover:bg-slate-100 transition-all duration-300">
              Enroll in Online Banking
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-xl text-sm font-light hover:bg-white/10 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineBanking;