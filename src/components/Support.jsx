import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, Clock, MapPin, CheckCircle, ChevronDown } from 'lucide-react';

const Support = ({ isVisible }) => {
  const [openFaq, setOpenFaq] = useState(null);

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our support team",
      details: "1-800-PROSPECT (1-800-776-7732)",
      availability: "24/7",
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Instant help through our online chat",
      details: "Available in online banking",
      availability: "6AM - 10PM EST",
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your questions anytime",
      details: "support@prospectvirtualfinance.com",
      availability: "24/7",
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: MapPin,
      title: "Branch Locator",
      description: "Find a branch near you",
      details: "50+ locations nationwide",
      availability: "Branch hours vary",
      color: "bg-orange-500/10 text-orange-600"
    }
  ];

  const faqs = [
    {
      question: "How do I report a lost or stolen card?",
      answer: "Call us immediately at 1-800-PROSPECT to report a lost or stolen card. You can also temporarily lock your card through our mobile app while you search for it."
    },
    {
      question: "What should I do if I suspect fraud?",
      answer: "Contact our fraud department immediately at 1-800-PROSPECT. We'll secure your accounts and investigate any suspicious activity. You can also set up custom alerts in online banking."
    },
    {
      question: "How do I update my personal information?",
      answer: "You can update your address, phone number, and email through online banking or our mobile app. For name changes or other significant updates, please visit a branch."
    },
    {
      question: "What are your wire transfer cut-off times?",
      answer: "Domestic wire transfers submitted before 3:00 PM EST on business days are processed same-day. International wires have a 2:00 PM EST cut-off. Transfers after these times process the next business day."
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 mb-6">
            Customer <span className="font-normal text-indigo-600">Support</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            We're here to help whenever you need us. Multiple support channels available 
            to assist with your banking needs and answer any questions.
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/60">
              <div className={`w-14 h-14 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                <method.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-normal text-slate-900 mb-3">{method.title}</h3>
              <p className="text-sm text-slate-600 mb-4 font-light">{method.description}</p>
              <div className="text-sm font-normal text-slate-900 mb-2">{method.details}</div>
              <div className="flex items-center justify-center text-xs text-slate-500">
                <Clock size={12} className="mr-1" />
                {method.availability}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-slate-50/50 rounded-2xl p-12 border border-slate-200/60">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200/60">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-normal text-sm text-slate-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`flex-shrink-0 text-indigo-600 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                    size={18}
                    strokeWidth={1.5}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-6 pt-0 text-slate-600 text-sm font-light leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;