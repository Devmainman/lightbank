import React from 'react';
import { Building, Factory, Truck, Warehouse, CheckCircle, Calculator, Users, TrendingUp } from 'lucide-react';

const CommercialLending = ({ isVisible }) => {
  const loanTypes = [
    {
      icon: Building,
      title: "Commercial Real Estate",
      description: "Finance office buildings, retail spaces, and industrial properties",
      amount: "Up to $5M",
      term: "Up to 25 years",
      features: ["Fixed & variable rates", "Construction financing", "Refinancing options"]
    },
    {
      icon: Factory,
      title: "Equipment Financing",
      description: "Purchase machinery, vehicles, and technology for your business",
      amount: "Up to $2M",
      term: "Up to 7 years",
      features: ["100% financing available", "Tax benefits", "Quick approval"]
    },
    {
      icon: Truck,
      title: "Working Capital",
      description: "Manage cash flow and operational expenses",
      amount: "Up to $1M",
      term: "1-5 years",
      features: ["Flexible terms", "No collateral required", "Fast funding"]
    },
    {
      icon: Warehouse,
      title: "Inventory Financing",
      description: "Stock up on inventory for seasonal demands",
      amount: "Up to $500K",
      term: "6-18 months",
      features: ["Seasonal terms", "Inventory as collateral", "Growth capital"]
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Application",
      description: "Complete our simple online application"
    },
    {
      step: "2",
      title: "Review",
      description: "Our team analyzes your business needs"
    },
    {
      step: "3",
      title: "Approval",
      description: "Get your loan decision quickly"
    },
    {
      step: "4",
      title: "Funding",
      description: "Receive funds for your business growth"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Commercial <span className="font-normal text-indigo-600">Lending</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Fuel your business growth with tailored commercial lending solutions. 
            From real estate to equipment financing, we're here to support your expansion.
          </p>
        </div>
      </div>

      {/* Loan Products */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {loanTypes.map((loan, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <loan.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{loan.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{loan.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500 font-light">Loan Amount</div>
                  <div className="text-sm font-normal text-slate-900">{loan.amount}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500 font-light">Term</div>
                  <div className="text-sm font-normal text-slate-900">{loan.term}</div>
                </div>
              </div>

              <ul className="space-y-2 mb-8">
                {loan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Simple Application Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-light">
                  {step.step}
                </div>
                <h3 className="text-lg font-normal text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 font-light">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommercialLending;