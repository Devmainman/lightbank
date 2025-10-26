import React from 'react';
import { Home, Car, GraduationCap, Handshake, CheckCircle, Calculator, Shield, Clock } from 'lucide-react';

const LoansMortgages = ({ isVisible }) => {
  const loanProducts = [
    {
      icon: Home,
      title: "Mortgage Loans",
      description: "Purchase or refinance your home with competitive rates",
      rates: "From 6.25% APR",
      features: ["Fixed & Adjustable Rates", "Low Down Payments", "Quick Pre-Approval"],
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: Car,
      title: "Auto Loans",
      description: "Finance your new or used vehicle with great terms",
      rates: "From 5.99% APR",
      features: ["New & Used Vehicles", "Flexible Terms", "Fast Approval"],
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: GraduationCap,
      title: "Student Loans",
      description: "Invest in education with student loan options",
      rates: "From 4.99% APR",
      features: ["Undergraduate & Graduate", "Deferred Payments", "Cosigner Options"],
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: Handshake,
      title: "Personal Loans",
      description: "Flexible loans for various personal needs",
      rates: "From 7.50% APR",
      features: ["Debt Consolidation", "Home Improvements", "Medical Expenses"],
      color: "bg-orange-500/10 text-orange-600"
    }
  ];

  const mortgageRates = [
    { term: "30-Year Fixed", rate: "6.25%", apr: "6.35%" },
    { term: "15-Year Fixed", rate: "5.75%", apr: "5.85%" },
    { term: "5/1 ARM", rate: "5.99%", apr: "6.25%" },
    { term: "FHA Loan", rate: "6.10%", apr: "6.30%" }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Loans & <span className="font-normal text-indigo-600">Mortgages</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Find the perfect financing solution for your goals. From buying your dream home 
            to funding your education, we offer competitive rates and personalized service.
          </p>
        </div>
      </div>

      {/* Loan Products */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {loanProducts.map((loan, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className={`w-14 h-14 ${loan.color} rounded-2xl flex items-center justify-center mb-6`}>
                <loan.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{loan.title}</h3>
              <p className="text-sm text-slate-600 mb-4 font-light">{loan.description}</p>
              <div className="text-2xl font-light text-indigo-600 mb-4">{loan.rates}</div>
              <ul className="space-y-2 mb-6">
                {loan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-2 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Mortgage Rates */}
        <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-8 text-center">Current Mortgage Rates</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mortgageRates.map((rate, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center border border-slate-200/60">
                <div className="text-lg font-normal text-slate-900 mb-2">{rate.term}</div>
                <div className="text-3xl font-light text-indigo-600 mb-1">{rate.rate}</div>
                <div className="text-xs text-slate-500 font-light">APR: {rate.apr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Calculator,
                title: "Easy Application",
                description: "Apply online in minutes with our streamlined process"
              },
              {
                icon: Shield,
                title: "Secure & Safe",
                description: "Your information is protected with bank-level security"
              },
              {
                icon: Clock,
                title: "Fast Decisions",
                description: "Get pre-approved quickly and know your budget"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-normal text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 font-light">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoansMortgages;