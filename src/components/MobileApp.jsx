import React from 'react';
import { Smartphone, Download, Shield, Zap, Clock, Bell, CreditCard, BarChart3 } from 'lucide-react';

const MobileApp = ({ isVisible }) => {
  const features = [
    {
      icon: CreditCard,
      title: "Mobile Wallet",
      description: "Add your cards to Apple Pay, Google Pay, or Samsung Pay",
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: Zap,
      title: "Quick Transfers",
      description: "Send money instantly with Zelle® and other transfer services",
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Custom notifications for transactions, bills, and security",
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: BarChart3,
      title: "Spending Insights",
      description: "Track and categorize your spending with visual reports",
      color: "bg-orange-500/10 text-orange-600"
    },
    {
      icon: Shield,
      title: "Security Controls",
      description: "Freeze cards, set spending limits, and monitor account activity",
      color: "bg-red-500/10 text-red-600"
    },
    {
      icon: Clock,
      title: "24/7 Banking",
      description: "Full banking services available anytime, anywhere",
      color: "bg-indigo-500/10 text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full mb-6 border border-indigo-100">
            <Smartphone size={14} strokeWidth={1.5} />
            <span className="font-light text-xs tracking-widest uppercase">Award-Winning Mobile Experience</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Banking in Your <span className="font-normal text-indigo-600">Pocket</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Manage your finances securely from anywhere with our feature-rich mobile app. 
            Deposit checks, pay bills, transfer money, and track your investments all in one place.
          </p>
        </div>

        {/* App Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60 group">
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-normal text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-600 font-light">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Download Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-3xl p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-light mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-indigo-100 mb-8 text-sm font-light leading-relaxed">
                Download the Prospect Virtual Finance Bank app today and experience 
                the future of mobile banking. Available on both iOS and Android devices.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center space-x-3 px-6 py-4 bg-black/90 text-white rounded-xl text-sm font-light hover:bg-black transition-all duration-300 hover:scale-[1.02] shadow-md border border-gray-800/50">
                  <Download size={18} />
                  <div className="text-left">
                    <div className="text-[10px] tracking-wide">Download on the</div>
                    <div className="text-base font-light">App Store</div>
                  </div>
                </button>
                <button className="flex items-center justify-center space-x-3 px-6 py-4 bg-black/90 text-white rounded-xl text-sm font-light hover:bg-black transition-all duration-300 hover:scale-[1.02] shadow-md border border-gray-800/50">
                  <Download size={18} />
                  <div className="text-left">
                    <div className="text-[10px] tracking-wide">GET IT ON</div>
                    <div className="text-base font-light">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-full opacity-40 animate-pulse"></div>
                <div className="relative w-64 h-64 bg-white/5 backdrop-blur-sm rounded-full border-2 border-white/20 flex items-center justify-center shadow-2xl">
                  <Smartphone className="w-32 h-32 text-white/80" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileApp;