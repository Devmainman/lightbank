import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import PersonalBanking from './components/PersonalBanking';
import CheckingSavings from './components/CheckingSavings';
import CreditCards from './components/CreditCards';
import BusinessBanking from './components/BusinessBanking';
import MobileApp from './components/MobileApp';

import LoansMortgages from './components/LoansMortgages';
import OnlineBanking from './components/OnlineBanking';
import BusinessAccounts from './components/BusinessAccounts';
import CommercialLending from './components/CommercialLending';
import TreasuryManagement from './components/TreasuryManagement';
import PrivateBanking from './components/PrivateBanking';
import InvestmentServices from './components/InvestmentServices';
import Investments from './components/Investments';
import Values from './components/Values';
import Support from './components/Support';

// Component to handle mobile menu auto-close on route change
const MobileMenuHandler = ({ setMobileMenuOpen }) => {
  const location = useLocation();

  useEffect(() => {
    // Close mobile menu ONLY when route changes
    setMobileMenuOpen(false);
  }, [location.pathname]); // 👈 notice only pathname, no mobileMenuOpen in deps

  return null;
};


const ProspectBankLanding = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef(null);

  const testimonials = [
    {
      text: "Switching my mortgage and checking accounts to Prospect Virtual Finance Bank was the best financial decision I've made. The mobile app is flawless, and customer service is always available.",
      author: "Sarah J., Small Business Owner",
      rating: 5
    },
    {
      text: "I needed fast approval for an auto loan, and Prospect Virtual Finance Bank delivered. Their loan officer walked me through every step. Transparent fees and great rates.",
      author: "Michael K., Engineer",
      rating: 5
    },
    {
      text: "The security features gave me peace of mind. I love the ability to instantly lock my card from the app if I misplace it. True peace of mind banking.",
      author: "Emily R., Finance Analyst",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "Is Prospect Virtual Finance Bank FDIC insured?",
      answer: "Yes, Prospect Virtual Finance Bank, N.A. is a member of the FDIC, and your deposits are insured up to the maximum legal limit. Your security is our top priority."
    },
    {
      question: "Are there any fees for the basic checking account?",
      answer: "We proudly offer our standard checking account with no monthly maintenance fees, no minimum balance requirements, and free digital transfers."
    },
    {
      question: "How quickly can I open a new account?",
      answer: "Our online account application typically takes less than 5 minutes to complete. Once submitted, approval is often instant, and you can start banking immediately."
    },
    {
      question: "Do you offer investment and wealth management services?",
      answer: "Yes, we offer comprehensive investment management, retirement planning, and dedicated private wealth advisors for high-net-worth clients."
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll("[id]");
    sections.forEach((section) => observerRef.current.observe(section));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <Router>
      <div className="min-h-screen bg-white font-['Montserrat']">
        {/* Handle mobile menu auto-close on route change */}
        <MobileMenuHandler setMobileMenuOpen={setMobileMenuOpen} />

        
        <Header 
          scrollY={scrollY} 
          mobileMenuOpen={mobileMenuOpen} 
          setMobileMenuOpen={setMobileMenuOpen} 
        />
        
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <MainContent 
                isVisible={isVisible}
                activeTestimonial={activeTestimonial}
                setActiveTestimonial={setActiveTestimonial}
                openFaq={openFaq}
                setOpenFaq={setOpenFaq}
                testimonials={testimonials}
                faqs={faqs}
              />
            </>
          } />
          <Route path="/personal-banking" element={<PersonalBanking isVisible={isVisible} />} />
          <Route path="/checking-savings" element={<CheckingSavings isVisible={isVisible} />} />
          <Route path="/credit-cards" element={<CreditCards isVisible={isVisible} />} />
          <Route path="/business-banking" element={<BusinessBanking isVisible={isVisible} />} />
          <Route path="/mobile-app" element={<MobileApp isVisible={isVisible} />} />
          <Route path="/loans-mortgages" element={<LoansMortgages isVisible={isVisible} />} />
          <Route path="/online-banking" element={<OnlineBanking isVisible={isVisible} />} />
          <Route path="/business-accounts" element={<BusinessAccounts isVisible={isVisible} />} />
          <Route path="/commercial-lending" element={<CommercialLending isVisible={isVisible} />} />
          <Route path="/treasury-management" element={<TreasuryManagement isVisible={isVisible} />} />
          <Route path="/private-banking" element={<PrivateBanking isVisible={isVisible} />} />
          <Route path="/investment-services" element={<InvestmentServices isVisible={isVisible} />} />
          <Route path="/investments" element={<Investments isVisible={isVisible} />} />
          <Route path="/values" element={<Values isVisible={isVisible} />} />
          <Route path="/support" element={<Support isVisible={isVisible} />} />
        </Routes>
        
        <Footer />

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
          
          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) translateX(0px); 
            }
            50% { 
              transform: translateY(-20px) translateX(10px); 
            }
          }
          
          .animate-float {
            animation: float 6s infinite ease-in-out;
          }
        `}</style>
      </div>
    </Router>
  );
};

export default ProspectBankLanding;