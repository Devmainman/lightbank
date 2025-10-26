import React from 'react';
import { LineChart, PieChart, Target, TrendingUp, Shield, Users, CheckCircle, BarChart3 } from 'lucide-react';

const Investments = ({ isVisible }) => {
  const investmentOptions = [
    {
      icon: LineChart,
      title: "Stocks & ETFs",
      description: "Build wealth with individual stocks and exchange-traded funds",
      risk: "Medium to High",
      features: ["Diversified portfolios", "Sector-specific ETFs", "Dividend stocks"]
    },
    {
      icon: PieChart,
      title: "Mutual Funds",
      description: "Professional managed funds for diversified investing",
      risk: "Medium",
      features: ["Active management", "Automatic investing", "Professional oversight"]
    },
    {
      icon: Shield,
      title: "Bonds & Fixed Income",
      description: "Stable income with lower risk investments",
      risk: "Low to Medium",
      features: ["Government bonds", "Corporate bonds", "Municipal bonds"]
    },
    {
      icon: Target,
      title: "Alternative Investments",
      description: "Diversify beyond traditional markets",
      risk: "High",
      features: ["Real estate", "Private equity", "Commodities"]
    }
  ];

  const performance = [
    { fund: "Growth Portfolio", ytd: "+12.5%", "1yr": "+15.2%", "3yr": "+42.1%" },
    { fund: "Income Portfolio", ytd: "+5.8%", "1yr": "+7.3%", "3yr": "+22.4%" },
    { fund: "Balanced Portfolio", ytd: "+8.9%", "1yr": "+10.6%", "3yr": "+31.7%" },
    { fund: "Conservative Portfolio", ytd: "+4.2%", "1yr": "+5.1%", "3yr": "+16.8%" }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Investment <span className="font-normal text-indigo-600">Solutions</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Comprehensive investment strategies tailored to your financial goals and risk tolerance. 
            From conservative income to aggressive growth, we have the right solution for you.
          </p>
        </div>
      </div>

      {/* Investment Options */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {investmentOptions.map((option, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <option.icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal text-slate-900 mb-3">{option.title}</h3>
              <p className="text-sm text-slate-600 mb-4 font-light">{option.description}</p>
              <div className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-light mb-6">
                Risk: {option.risk}
              </div>
              <ul className="space-y-2">
                {option.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={14} />
                    <span className="text-xs font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Performance */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Portfolio Performance</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 font-normal text-slate-600">Investment Fund</th>
                  <th className="text-right py-4 font-normal text-slate-600">YTD Return</th>
                  <th className="text-right py-4 font-normal text-slate-600">1 Year Return</th>
                  <th className="text-right py-4 font-normal text-slate-600">3 Year Return</th>
                </tr>
              </thead>
              <tbody>
                {performance.map((fund, index) => (
                  <tr key={index} className="border-b border-slate-100">
                    <td className="py-4 font-light text-slate-900">{fund.fund}</td>
                    <td className="py-4 text-right font-light text-green-600">{fund.ytd}</td>
                    <td className="py-4 text-right font-light text-green-600">{fund["1yr"]}</td>
                    <td className="py-4 text-right font-light text-green-600">{fund["3yr"]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-6 text-center font-light">
            *Past performance is not indicative of future results
          </p>
        </div>
      </div>
    </div>
  );
};

export default Investments;