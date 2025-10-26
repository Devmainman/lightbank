import React from 'react';
import { DollarSign, Shield, Zap, BarChart3, Clock, Users, CheckCircle, ArrowRight } from 'lucide-react';

const TreasuryManagement = ({ isVisible }) => {
  const services = [
    {
      icon: DollarSign,
      title: "Cash Management",
      description: "Optimize your cash flow with advanced management tools",
      features: ["Automated sweeps", "Zero balance accounting", "Investment tracking"],
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: Shield,
      title: "Payment Solutions",
      description: "Secure and efficient payment processing",
      features: ["ACH processing", "Wire transfers", "Positive Pay"],
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: BarChart3,
      title: "Reporting & Analytics",
      description: "Comprehensive financial insights and reporting",
      features: ["Custom reporting", "Real-time analytics", "Forecasting tools"],
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: Users,
      title: "Multi-user Access",
      description: "Role-based access control for your team",
      features: ["Custom permissions", "Audit trails", "Approval workflows"],
      color: "bg-orange-500/10 text-orange-600"
    }
  ];

  const solutions = [
    {
      category: "Small Business",
      features: ["Basic cash management", "Online bill pay", "Account reconciliation"],
      price: "Starting at $50/month"
    },
    {
      category: "Corporate",
      features: ["Advanced treasury", "Multi-bank reporting", "Investment management"],
      price: "Starting at $200/month"
    },
    {
      category: "Enterprise",
      features: ["Custom solutions", "API integration", "Dedicated support"],
      price: "Custom pricing"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Treasury <span className="font-normal text-indigo-600">Management</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Advanced cash management and payment solutions for businesses of all sizes. 
            Optimize your financial operations with our comprehensive treasury services.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{service.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-2 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Solutions */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Tailored Solutions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center border border-slate-200/60">
                <h3 className="text-lg font-normal text-slate-900 mb-4">{solution.category}</h3>
                <div className="text-2xl font-light text-indigo-600 mb-6">{solution.price}</div>
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="text-sm text-slate-600 font-light">• {feature}</li>
                  ))}
                </ul>
                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreasuryManagement;