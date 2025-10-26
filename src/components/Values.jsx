import React from 'react';
import { Heart, Users, Shield, Target, Award, CheckCircle } from 'lucide-react';

const Values = ({ isVisible }) => {
  const values = [
    {
      icon: Users,
      title: "Client First",
      description: "Your success is our priority. We build lasting relationships based on trust and mutual respect.",
      principles: ["Personalized service", "Transparent communication", "Long-term partnerships"]
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with the highest ethical standards and always put your interests first.",
      principles: ["Ethical banking", "Honest advice", "Accountability"]
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from service to financial solutions.",
      principles: ["Continuous improvement", "Quality service", "Innovation"]
    },
    {
      icon: Heart,
      title: "Community",
      description: "We're committed to supporting the communities where we live and work.",
      principles: ["Local investment", "Community programs", "Financial education"]
    }
  ];

  const commitments = [
    "FDIC insured deposits",
    "24/7 fraud monitoring",
    "Sustainable banking practices",
    "Financial literacy programs",
    "Local business support",
    "Charitable giving"
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Our <span className="font-normal text-indigo-600">Values</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            At Prospect Virtual Finance Bank, our values guide everything we do. 
            We're committed to building trust, fostering relationships, and creating positive impact.
          </p>
        </div>
      </div>

      {/* Values Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {values.map((value, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-pink-500/10 text-pink-600 rounded-xl flex items-center justify-center mb-6">
                <value.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{value.title}</h3>
              <p className="text-sm text-slate-600 mb-6 font-light">{value.description}</p>
              <ul className="space-y-2">
                {value.principles.map((principle, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <Award className="text-pink-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Commitments */}
        <div className="bg-pink-50/50 rounded-2xl p-12 border border-pink-200/50">
          <h2 className="text-3xl font-light text-slate-900 mb-8 text-center">Our Commitments</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {commitments.map((commitment, index) => (
              <div key={index} className="flex items-center text-slate-700">
                <CheckCircle className="text-pink-600 mr-3 flex-shrink-0" size={16} />
                <span className="text-sm font-light">{commitment}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Values;