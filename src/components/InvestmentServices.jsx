import React from 'react';
import { TrendingUp, PieChart, Target, Users, Shield, BarChart3, CheckCircle, Award } from 'lucide-react';

const InvestmentServices = ({ isVisible }) => {
  const services = [
    {
      icon: PieChart,
      title: "Portfolio Management",
      description: "Professional management of your investment portfolio",
      features: ["Diversified strategies", "Risk assessment", "Regular rebalancing"]
    },
    {
      icon: Target,
      title: "Retirement Planning",
      description: "Comprehensive retirement and pension planning",
      features: ["IRA accounts", "401(k) rollovers", "Income planning"]
    },
    {
      icon: Users,
      title: "Financial Planning",
      description: "Holistic financial planning and advice",
      features: ["Goal setting", "Cash flow analysis", "Tax planning"]
    },
    {
      icon: BarChart3,
      title: "Market Research",
      description: "Access to exclusive market insights and research",
      features: ["Economic analysis", "Sector research", "Investment themes"]
    }
  ];

  const accountTypes = [
    {
      type: "Brokerage Account",
      minDeposit: "$2,500",
      features: ["Stock trading", "ETF investing", "Options trading"],
      bestFor: "Active Investors"
    },
    {
      type: "IRA Account",
      minDeposit: "$1,000",
      features: ["Tax advantages", "Retirement focus", "Long-term growth"],
      bestFor: "Retirement Savers"
    },
    {
      type: "Managed Account",
      minDeposit: "$25,000",
      features: ["Professional management", "Custom strategy", "Regular reporting"],
      bestFor: "Busy Professionals"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Investment <span className="font-normal text-indigo-600">Services</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Professional investment management and financial planning services to help you 
            achieve your financial goals and build long-term wealth.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-green-500/10 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <service.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{service.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Account Types */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Investment Accounts</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {accountTypes.map((account, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center border border-slate-200/60">
                <h3 className="text-lg font-normal text-slate-900 mb-4">{account.type}</h3>
                <div className="text-sm text-slate-500 mb-2 font-light">Minimum Deposit</div>
                <div className="text-xl font-light text-indigo-600 mb-6">{account.minDeposit}</div>
                <div className="text-xs text-slate-500 mb-4 font-light">Best For:</div>
                <div className="text-sm font-normal text-slate-700 mb-6">{account.bestFor}</div>
                <ul className="space-y-2 mb-8">
                  {account.features.map((feature, i) => (
                    <li key={i} className="text-xs text-slate-600 font-light">• {feature}</li>
                  ))}
                </ul>
                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                  Open Account
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentServices;