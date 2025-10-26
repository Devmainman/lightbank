import React from 'react';
import { CheckCircle, Clock, Zap, Shield, DollarSign, TrendingUp } from 'lucide-react';

const CheckingSavings = ({ isVisible }) => {
  const accounts = [
    {
      name: "Essential Checking",
      description: "Simple, no-fee checking for everyday banking",
      apy: "0.10%",
      minBalance: "$0",
      monthlyFee: "$0",
      features: ["Free Debit Card", "Mobile Banking", "Bill Pay", "Zelle®"],
      color: "border-blue-200 bg-blue-50/50"
    },
    {
      name: "Premium Checking",
      description: "Enhanced benefits with relationship rewards",
      apy: "0.25%",
      minBalance: "$5,000",
      monthlyFee: "$0 with min balance",
      features: ["Higher APY", "ATM Fee Rebates", "Overdraft Protection", "Priority Support"],
      color: "border-purple-200 bg-purple-50/50"
    },
    {
      name: "High-Yield Savings",
      description: "Maximize your savings with competitive rates",
      apy: "4.50%",
      minBalance: "$0",
      monthlyFee: "$0",
      features: ["No Minimum Balance", "6 Withdrawals/Month", "Auto-Save Tools", "Goal Tracking"],
      color: "border-green-200 bg-green-50/50"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Checking & <span className="font-normal text-indigo-600">Savings</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Choose the perfect account for your financial needs. From simple everyday checking 
            to high-yield savings, we have options designed to help you manage and grow your money.
          </p>
        </div>

        {/* Account Comparison */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {accounts.map((account, i) => (
            <div key={i} className={`rounded-2xl p-8 border-2 ${account.color} hover:shadow-md transition-all duration-300`}>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{account.name}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{account.description}</p>
              
              <div className="mb-6">
                <div className="text-3xl font-light text-slate-900">{account.apy}</div>
                <div className="text-xs text-slate-500 font-light">Annual Percentage Yield</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-sm font-normal text-slate-900">Min Balance</div>
                  <div className="text-xs text-slate-600 font-light">{account.minBalance}</div>
                </div>
                <div>
                  <div className="text-sm font-normal text-slate-900">Monthly Fee</div>
                  <div className="text-xs text-slate-600 font-light">{account.monthlyFee}</div>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {account.features.map((feature, j) => (
                  <li key={j} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={16} />
                    <span className="text-sm font-light">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                Open Account
              </button>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Shield,
              title: "FDIC Insured",
              description: "Your deposits protected up to $250,000"
            },
            {
              icon: Zap,
              title: "Instant Transfers",
              description: "Move money between accounts immediately"
            },
            {
              icon: Clock,
              title: "24/7 Access",
              description: "Bank on your schedule with digital tools"
            },
            {
              icon: TrendingUp,
              title: "Growth Tools",
              description: "Automated savings and goal tracking"
            }
          ].map((feature, i) => (
            <div key={i} className="text-center p-6 bg-slate-50/50 rounded-xl border border-slate-200/60">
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

export default CheckingSavings;