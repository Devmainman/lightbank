import React, { useState } from 'react';
import { Star, CheckCircle, Award, Plane, ShoppingBag, Coffee } from 'lucide-react';

const CreditCards = ({ isVisible }) => {
  const [selectedCard, setSelectedCard] = useState(0);

  const cards = [
    {
      name: "Prospect Cash Rewards",
      description: "Unlimited 1.5% cash back on every purchase",
      annualFee: "$0",
      apr: "15.74% - 25.74%",
      rewards: ["1.5% Cash Back Everywhere", "No Annual Fee", "No Foreign Transaction Fees"],
      bonus: "$200 cash bonus after $500 spend",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Prospect Travel Elite",
      description: "Premium travel benefits and airport lounge access",
      annualFee: "$95",
      apr: "17.74% - 26.74%",
      rewards: ["3x Points on Travel", "5x Points on Flights", "Lounge Access", "Travel Insurance"],
      bonus: "50,000 bonus points after $4,000 spend",
      color: "from-purple-500 to-purple-600"
    },
    {
      name: "Prospect Business Rewards",
      description: "Smart spending solutions for business owners",
      annualFee: "$0 first year, then $95",
      apr: "16.74% - 25.74%",
      rewards: ["2x Points on Business Spending", "Employee Cards", "Expense Tracking", "Quarterly Reports"],
      bonus: "30,000 bonus points after $3,000 spend",
      color: "from-green-500 to-green-600"
    }
  ];

  const rewardCategories = [
    { icon: ShoppingBag, category: "Groceries", reward: "2% Cash Back" },
    { icon: Plane, category: "Travel", reward: "3x Points" },
    { icon: Coffee, category: "Dining", reward: "2% Cash Back" },
    { icon: Award, category: "Gas Stations", reward: "3% Cash Back" }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Credit Cards & <span className="font-normal text-indigo-600">Rewards</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Find the perfect card for your lifestyle. Earn cash back, travel rewards, 
            and enjoy premium benefits with our suite of credit cards.
          </p>
        </div>

        {/* Card Selection */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {cards.map((card, i) => (
            <button
              key={i}
              onClick={() => setSelectedCard(i)}
              className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
                selectedCard === i 
                  ? 'border-indigo-500 bg-indigo-50/50 shadow-sm' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className={`w-full h-32 bg-gradient-to-br ${card.color} rounded-xl mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-lg font-light">Prospect</div>
                  <div className="text-xs opacity-80">Virtual Finance</div>
                </div>
              </div>
              
              <h3 className="text-lg font-normal text-slate-900 mb-2">{card.name}</h3>
              <p className="text-sm text-slate-600 mb-4 font-light">{card.description}</p>
              
              <div className="flex justify-between text-xs text-slate-600 mb-4">
                <div>
                  <div className="font-normal">Annual Fee</div>
                  <div className="font-light">{card.annualFee}</div>
                </div>
                <div>
                  <div className="font-normal">Variable APR</div>
                  <div className="font-light">{card.apr}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Card Details */}
        <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-200/60 mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-light text-slate-900 mb-4">{cards[selectedCard].name}</h2>
              <p className="text-sm text-slate-600 mb-6 font-light">{cards[selectedCard].description}</p>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                <div className="flex items-center text-yellow-800 mb-2">
                  <Award size={16} className="mr-2" />
                  <span className="text-sm font-normal">Welcome Bonus</span>
                </div>
                <p className="text-sm text-yellow-700 font-light">{cards[selectedCard].bonus}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {cards[selectedCard].rewards.map((reward, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={16} />
                    <span className="text-sm font-light">{reward}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-sm font-light hover:bg-indigo-700 transition-all duration-300">
                Apply Now
              </button>
            </div>

            <div>
              <h3 className="text-lg font-normal text-slate-900 mb-6">Reward Categories</h3>
              <div className="grid grid-cols-2 gap-4">
                {rewardCategories.map((category, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/60 text-center">
                    <div className="w-10 h-10 bg-indigo-500/10 text-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <category.icon size={18} strokeWidth={1.5} />
                    </div>
                    <div className="text-sm font-normal text-slate-900 mb-1">{category.category}</div>
                    <div className="text-xs text-indigo-600 font-light">{category.reward}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditCards;