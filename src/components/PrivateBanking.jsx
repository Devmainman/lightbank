import React from 'react';
import { Crown, Users, Shield, TrendingUp, Globe, CheckCircle, Star } from 'lucide-react';

const PrivateBanking = ({ isVisible }) => {
  const services = [
    {
      icon: TrendingUp,
      title: "Wealth Management",
      description: "Comprehensive investment and portfolio management",
      features: ["Custom investment strategies", "Portfolio rebalancing", "Performance monitoring"]
    },
    {
      icon: Shield,
      title: "Estate Planning",
      description: "Preserve and transfer your legacy",
      features: ["Trust services", "Estate planning", "Charitable giving strategies"]
    },
    {
      icon: Globe,
      title: "International Banking",
      description: "Global financial solutions",
      features: ["Foreign currency accounts", "International wire transfers", "Offshore investment options"]
    },
    {
      icon: Users,
      title: "Family Office",
      description: "Comprehensive family wealth services",
      features: ["Multi-generational planning", "Family governance", "Philanthropic advisory"]
    }
  ];

  const benefits = [
    "Dedicated private banker",
    "Priority service and support",
    "Customized lending solutions",
    "Exclusive investment opportunities",
    "Family wealth planning",
    "Concierge-level service"
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-amber-50 text-amber-700 rounded-full mb-6 border border-amber-100">
            <Crown size={14} strokeWidth={1.5} />
            <span className="font-light text-xs tracking-widest uppercase">Exclusive Service</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Private <span className="font-normal text-indigo-600">Banking</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Personalized banking and wealth management for high-net-worth individuals and families. 
            Experience the highest level of service and sophisticated financial solutions.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <service.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{service.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <Star className="text-amber-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-amber-50/50 rounded-2xl p-12 border border-amber-200/50">
          <h2 className="text-3xl font-light text-slate-900 mb-8 text-center">Private Banking Benefits</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center text-slate-700">
                <CheckCircle className="text-amber-600 mr-3 flex-shrink-0" size={16} />
                <span className="text-sm font-light">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-sm text-slate-600 mb-6 font-light">
            Minimum relationship requirement: $1,000,000 in investable assets
          </p>
          <button className="bg-amber-600 text-white px-8 py-3 rounded-xl text-sm font-light hover:bg-amber-700 transition-all duration-300">
            Schedule a Private Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivateBanking;