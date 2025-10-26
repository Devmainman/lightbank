import React from 'react';
import { Building, Users, BarChart3, Target, Shield, Zap } from 'lucide-react';

const BusinessBanking = ({ isVisible }) => {
  const solutions = [
    {
      icon: Building,
      title: "Business Checking",
      description: "Accounts designed for your business size and transaction volume",
      features: ["No Monthly Fees", "Free Digital Banking", "Merchant Services"],
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: BarChart3,
      title: "Commercial Lending",
      description: "Growth capital and equipment financing solutions",
      features: ["Business Loans", "Lines of Credit", "Equipment Financing"],
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: Users,
      title: "Treasury Management",
      description: "Advanced cash flow and payment solutions",
      features: ["ACH Processing", "Wire Transfers", "Account Reconciliation"],
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: Target,
      title: "Investment Services",
      description: "Business investment and retirement planning",
      features: ["401(k) Plans", "Business Brokerage", "Wealth Management"],
      color: "bg-orange-500/10 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Business & <span className="font-normal text-indigo-600">Wealth</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Comprehensive financial solutions for businesses of all sizes. From startup 
            checking accounts to sophisticated treasury management, we're here to support your growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
              Explore Business Solutions
            </button>
            <button className="border border-slate-300 text-slate-700 px-8 py-3 rounded-xl text-sm font-light hover:bg-white transition-all duration-300">
              Contact Business Specialist
            </button>
          </div>
        </div>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, i) => (
            <div key={i} className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className={`w-16 h-16 mx-auto mb-6 ${solution.color} rounded-2xl flex items-center justify-center`}>
                <solution.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-normal text-slate-900 mb-4">{solution.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{solution.description}</p>
              <ul className="space-y-2 text-left">
                {solution.features.map((feature, j) => (
                  <li key={j} className="text-xs text-slate-600 font-light flex items-center">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Business Size Solutions */}
      <div className="bg-slate-50/50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <h2 className="text-3xl sm:text-4xl font-light text-center text-slate-900 mb-12 tracking-tight">
            Solutions for Every <span className="font-normal text-indigo-600">Business Stage</span>
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                stage: "Startup & Small Business",
                description: "Essential banking tools to launch and grow your business",
                features: ["Business Checking", "Credit Cards", "Online Banking", "Payment Processing"],
                color: "border-blue-200"
              },
              {
                stage: "Growing Business",
                description: "Advanced solutions for scaling operations and managing cash flow",
                features: ["Commercial Lending", "Treasury Management", "Employee Benefits", "Merchant Services"],
                color: "border-purple-200"
              },
              {
                stage: "Corporate & Commercial",
                description: "Sophisticated banking for established businesses and institutions",
                features: ["Corporate Banking", "International Services", "Wealth Management", "Succession Planning"],
                color: "border-green-200"
              }
            ].map((business, i) => (
              <div key={i} className={`bg-white rounded-2xl p-8 border-2 ${business.color} hover:shadow-md transition-all duration-300`}>
                <h3 className="text-xl font-normal text-slate-900 mb-4">{business.stage}</h3>
                <p className="text-sm text-slate-600 mb-6 font-light">{business.description}</p>
                <ul className="space-y-3 mb-8">
                  {business.features.map((feature, j) => (
                    <li key={j} className="flex items-center text-slate-700">
                      <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={16} />
                      <span className="text-sm font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white border border-slate-300 text-slate-700 py-3 rounded-xl text-sm font-light hover:bg-slate-50 transition-all duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessBanking;