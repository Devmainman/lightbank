import React from "react";
import { Building2, Menu, X, ArrowRight, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

// Import your site config (you might need to adjust the import path)
import siteConfig from "../../public/config/site-config.json";

const Header = ({ scrollY, mobileMenuOpen, setMobileMenuOpen }) => {
  const isScrolled = scrollY > 40;
  const location = useLocation();

  const navigationItems = [
    { 
      path: "/personal-banking", 
      label: "Personal Banking",
      subItems: [
        { path: "/checking-savings", label: "Checking & Savings" },
        { path: "/credit-cards", label: "Credit Cards & Rewards" },
        { path: "/loans-mortgages", label: "Loans & Mortgages" },
        { path: "/online-banking", label: "Online Banking" },
        { path: "/mobile-app", label: "Mobile App" }
      ]
    },
    { 
      path: "/business-banking", 
      label: "Business & Wealth",
      subItems: [
        { path: "/business-accounts", label: "Business Accounts" },
        { path: "/commercial-lending", label: "Commercial Lending" },
        { path: "/treasury-management", label: "Treasury Management" },
        { path: "/private-banking", label: "Private Banking" },
        { path: "/investment-services", label: "Investment Services" }
      ]
    },
    { path: "/investments", label: "Investments" },
    { path: "/values", label: "Our Values" },
    { path: "/support", label: "Support" },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-2xl shadow-sm border-b border-slate-200/50"
            : "bg-white/95 backdrop-blur-2xl shadow-sm border-b border-slate-200/50 md:bg-white/5 md:backdrop-blur-md md:border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex justify-between items-center h-14 md:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-20 flex items-center justify-center overflow-hidden">
                {siteConfig.logos.primary.src ? (
                  <img 
                    src={siteConfig.logos.primary.src} 
                    alt={siteConfig.logos.primary.alt}
                    className="w-full h-full object-contain p-1"
                  />
                ) : (
                  <Building2 className={`w-4 h-4 ${isScrolled ? "text-indigo-600" : "text-indigo-200"}`} />
                )}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navigationItems.map((item) => (
                <div key={item.path} className="relative group">
                  {item.subItems ? (
                    <>
                      <button
                        className={`text-[10px] font-light tracking-wide transition-all relative py-2 ${
                          isScrolled ? "text-slate-600 hover:text-slate-900" : "text-white/70 hover:text-white"
                        }`}
                      >
                        {item.label}
                        <span className={`absolute bottom-0 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ${
                          isScrolled ? "bg-indigo-600" : "bg-white"
                        }`}></span>
                      </button>
                      
                      <div className="absolute top-full left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                        <div className="bg-white/95 backdrop-blur-2xl rounded-2xl shadow-xl border border-slate-200/60 p-4">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className="block py-2.5 px-3 text-slate-600 hover:text-indigo-600 font-light text-xs tracking-wide rounded-lg hover:bg-slate-50/50 transition-all duration-200"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`text-[10px] font-light tracking-wide transition-all relative py-2 ${
                        isScrolled ? "text-slate-600 hover:text-slate-900" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <span className={`absolute bottom-0 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ${
                        isScrolled ? "bg-indigo-600" : "bg-white"
                      }`}></span>
                    </Link>
                  )}
                </div>
              ))}

              <a
                href="https://m.prospectvirtualfinance.com/login"
                className={`ml-2 relative inline-flex items-center gap-1.5 text-xs font-light tracking-wider px-5 py-2 rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? "text-white bg-indigo-600/90 hover:bg-indigo-700 border border-indigo-600" 
                    : "text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30"
                }`}
              >
                Login
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? "text-slate-700 hover:bg-slate-100" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
              onClick={closeMobileMenu}
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl border-l border-slate-200 z-50 md:hidden overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-white sticky top-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg flex items-center justify-center border border-indigo-200 overflow-hidden">
                    {siteConfig.logos.primary.src ? (
                      <img 
                        src={siteConfig.logos.primary.src} 
                        alt={siteConfig.logos.primary.alt}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <Building2 className="w-4 h-4 text-indigo-600" />
                    )}
                  </div>
                  <span className="text-sm font-light tracking-wide text-slate-800">
                    {siteConfig.bankName}
                  </span>
                </div>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="p-6 space-y-0">
                {navigationItems.map((item) => (
                  <div key={item.path} className="border-b border-slate-100 last:border-b-0">
                    {item.subItems ? (
                      <MobileDropdown 
                        item={item} 
                        closeMobileMenu={closeMobileMenu}
                      />
                    ) : (
                      <Link
                        to={item.path}
                        onClick={closeMobileMenu}
                        className={`flex items-center justify-between py-4 font-light text-sm tracking-wide transition-colors ${
                          location.pathname === item.path 
                            ? 'text-indigo-600 bg-indigo-50' 
                            : 'text-slate-600 hover:text-indigo-600'
                        }`}
                      >
                        {item.label}
                        <ChevronRight size={16} className="text-slate-400" />
                      </Link>
                    )}
                  </div>
                ))}

                {/* Login Button */}
                <div className="pt-6">
                  <a
                    href="https://m.prospectvirtualfinance.com/login"
                    className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3.5 rounded-xl font-light text-sm tracking-wider shadow-sm hover:bg-indigo-700 transition-all duration-300"
                    onClick={closeMobileMenu}
                  >
                    Online Banking Login
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

// Mobile Dropdown Component
const MobileDropdown = ({ item, closeMobileMenu }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-4 text-slate-600 hover:text-indigo-600 font-light text-sm tracking-wide transition-colors"
      >
        {item.label}
        <ChevronRight 
          size={16} 
          className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="pl-4 pb-2 space-y-1">
          {item.subItems.map((subItem) => (
            <Link
              key={subItem.path}
              to={subItem.path}
              onClick={closeMobileMenu}
              className={`block py-3 px-4 font-light text-xs tracking-wide rounded-lg transition-all duration-200 ${
                location.pathname === subItem.path
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Header;