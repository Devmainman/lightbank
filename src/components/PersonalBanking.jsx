import React from 'react';
import { ArrowRight, Shield, Clock, Zap, Smartphone, CreditCard, PiggyBank, Home, LineChart } from 'lucide-react';

const AnimatedSection = ({ children, className = "", delay = 0, isVisible }) => {
  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const PersonalBanking = ({ isVisible }) => {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <AnimatedSection className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50" isVisible={isVisible}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6 leading-tight">
              Personal Banking <span className="font-normal text-indigo-600">Made Simple</span>
            </h1>
            <p className="text-sm text-slate-600 mb-8 font-light leading-relaxed max-w-2xl mx-auto">
              Experience banking that adapts to your life with innovative products, 
              competitive rates, and exceptional service designed for your financial journey.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Quick Access Grid */}
      <AnimatedSection className="py-16 bg-white" isVisible={isVisible} delay={200}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Smartphone,
                title: "Digital Banking",
                description: "Manage your finances 24/7 with our secure online and mobile platforms",
                features: ["Mobile Check Deposit", "Bill Pay", "Account Transfers"],
                color: "bg-blue-500/10 text-blue-600"
              },
              {
                icon: Shield,
                title: "Security First",
                description: "Advanced protection for your accounts and personal information",
                features: ["Real-time Alerts", "Biometric Login", "Card Controls"],
                color: "bg-green-500/10 text-green-600"
              },
              {
                icon: Clock,
                title: "24/7 Support",
                description: "Get help whenever you need it with our dedicated support team",
                features: ["Live Chat", "Phone Support", "Video Banking"],
                color: "bg-purple-500/10 text-purple-600"
              }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
                <div className={`w-16 h-16 mx-auto mb-6 ${feature.color} rounded-2xl flex items-center justify-center`}>
                  <feature.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-normal text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-600 mb-4 font-light">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, j) => (
                    <li key={j} className="text-xs text-slate-500 font-light">• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Account Types */}
      <AnimatedSection className="py-16 bg-slate-50/50" isVisible={isVisible} delay={400}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <h2 className="text-3xl sm:text-4xl font-light text-center text-slate-900 mb-12 tracking-tight">
            Choose Your Account
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                type: "Checking",
                icon: CreditCard,
                description: "Everyday banking with no monthly fees and premium benefits",
                features: ["No Minimum Balance", "Free Debit Card", "Mobile Banking", "Overdraft Protection"],
                apy: "0.10%",
                color: "from-blue-500/10 to-blue-600/10",
                buttonColor: "bg-blue-600 hover:bg-blue-700"
              },
              {
                type: "Savings",
                icon: PiggyBank,
                description: "Grow your savings with competitive rates and flexible access",
                features: ["High-Yield APY", "No Monthly Fees", "Auto-Save Tools", "Goal Tracking"],
                apy: "4.50%",
                color: "from-green-500/10 to-green-600/10",
                buttonColor: "bg-green-600 hover:bg-green-700"
              }
            ].map((account, i) => (
              <div key={i} className={`bg-gradient-to-br ${account.color} rounded-2xl p-8 border border-slate-200/60`}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mr-4">
                    <account.icon size={24} className="text-slate-700" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-light text-slate-900">{account.type}</h3>
                    <p className="text-lg font-normal text-slate-600">{account.apy} APY*</p>
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 mb-6 font-light">{account.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {account.features.map((feature, j) => (
                    <li key={j} className="flex items-center text-slate-700">
                      <div className="w-2 h-2 bg-current rounded-full mr-3 opacity-60"></div>
                      <span className="text-sm font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full ${account.buttonColor} text-white py-3 rounded-xl text-sm font-light transition-all duration-300 hover:shadow-md`}>
                  Open {account.type} Account
                </button>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default PersonalBanking;