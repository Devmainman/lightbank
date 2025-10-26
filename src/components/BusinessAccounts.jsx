import React from 'react';
import { Building, Users, Target, CheckCircle, BarChart3, Shield, Zap, Clock } from 'lucide-react';

const BusinessAccounts = ({ isVisible }) => {
  const accountTypes = [
    {
      title: "Basic Business Checking",
      description: "Perfect for small businesses and startups",
      monthlyFee: "$0",
      minBalance: "$500",
      features: ["200 free transactions/month", "Online banking", "Mobile check deposit", "Business debit card"],
      bestFor: "Startups & Small Businesses"
    },
    {
      title: "Business Advantage",
      description: "Enhanced features for growing businesses",
      monthlyFee: "$25",
      minBalance: "$5,000",
      features: ["500 free transactions/month", "Merchant services", "Advanced reporting", "Priority support"],
      bestFor: "Growing Companies"
    },
    {
      title: "Commercial Banking",
      description: "Premium solutions for established businesses",
      monthlyFee: "$50",
      minBalance: "$25,000",
      features: ["Unlimited transactions", "Treasury management", "Dedicated banker", "Custom solutions"],
      bestFor: "Established Businesses"
    }
  ];

  const businessFeatures = [
    {
      icon: BarChart3,
      title: "Cash Flow Management",
      description: "Track and optimize your business finances"
    },
    {
      icon: Shield,
      title: "Enhanced Security",
      description: "Multi-user access with custom permissions"
    },
    {
      icon: Zap,
      title: "Fast Processing",
      description: "Quick deposits and same-day transfers"
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Manage your business anytime, anywhere"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Business <span className="font-normal text-indigo-600">Accounts</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Designed to support your business growth. From startup checking to comprehensive 
            commercial banking, we have the right account for your business needs.
          </p>
        </div>
      </div>

      {/* Account Comparison */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {accountTypes.map((account, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border-2 ${
              index === 1 ? 'border-indigo-500' : 'border-slate-200/60'
            }`}>
              {index === 1 && (
                <div className="inline-flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-light mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-normal text-slate-900 mb-3">{account.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{account.description}</p>
              
              <div className="bg-slate-50 rounded-xl p-4 mb-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-xs text-slate-500 font-light">Monthly Fee</div>
                    <div className="text-lg font-normal text-slate-900">{account.monthlyFee}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-light">Min Balance</div>
                    <div className="text-lg font-normal text-slate-900">{account.minBalance}</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-xs text-slate-500 font-light mb-2">Best For:</div>
                <div className="text-sm font-normal text-indigo-600">{account.bestFor}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {account.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl text-sm font-light transition-all duration-300 ${
                index === 1 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}>
                Open Account
              </button>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessFeatures.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-slate-50/50 rounded-xl border border-slate-200/60">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <feature.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-normal text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-xs text-slate-600 font-light">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessAccounts;