import React from 'react';
import { Building2, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import your site config (you might need to adjust the import path)
import siteConfig from "../../public/config/site-config.json";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-40 flex items-center justify-center overflow-hidden">
                  {siteConfig.logos.footer.src ? (
                    <img 
                      src={siteConfig.logos.footer.src} 
                      alt={siteConfig.logos.footer.alt}
                      className="w-40 object-contain"
                    />
                  ) : (
                    <Building2 className="text-white" size={24} />
                  )}
                </div>
              </Link>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm">
              {siteConfig.bankTagline} We combine innovative technology with a steadfast commitment to your security and prosperity, creating a banking experience that's both modern and trustworthy.
            </p>
            <p className="text-sm font-semibold text-indigo-300 mb-4">
              FDIC Insured • Equal Housing Lender
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-indigo-400">Personal Banking</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/checking-savings" className="text-gray-400 hover:text-white transition-colors">Checking & Savings</Link></li>
              <li><Link to="/credit-cards" className="text-gray-400 hover:text-white transition-colors">Credit Cards & Rewards</Link></li>
              <li><Link to="/loans-mortgages" className="text-gray-400 hover:text-white transition-colors">Loans & Mortgages</Link></li>
              <li><Link to="/online-banking" className="text-gray-400 hover:text-white transition-colors">Online Banking</Link></li>
              <li><Link to="/mobile-app" className="text-gray-400 hover:text-white transition-colors">Mobile App</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-indigo-400">Business & Wealth</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/business-accounts" className="text-gray-400 hover:text-white transition-colors">Business Accounts</Link></li>
              <li><Link to="/commercial-lending" className="text-gray-400 hover:text-white transition-colors">Commercial Lending</Link></li>
              <li><Link to="/treasury-management" className="text-gray-400 hover:text-white transition-colors">Treasury Management</Link></li>
              <li><Link to="/private-banking" className="text-gray-400 hover:text-white transition-colors">Private Banking</Link></li>
              <li><Link to="/investment-services" className="text-gray-400 hover:text-white transition-colors">Investment Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-indigo-400">Support & Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/values" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/support" className="text-gray-400 hover:text-white transition-colors">Security & Fraud Center</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Accessibility</a></li>
              <li>
                <a 
                  href={`mailto:${siteConfig.contact.supportEmail}`} 
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Notice</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="md:flex md:items-center md:justify-between mb-4">
            <p className="text-sm text-gray-500 text-center md:text-left mb-4 md:mb-0">
              {siteConfig.copyright}
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Use</a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Data & Privacy Policy</a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Member Disclosures</a>
            </div>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            <span className="font-bold text-gray-500">Disclaimer:</span> Investment products are not FDIC insured, are not bank guaranteed, and may lose value. Deposit accounts offered by {siteConfig.bankName}, N.A. Member FDIC. Lending products are subject to credit application and approval. Rates, terms, and conditions apply and are subject to change without notice. {siteConfig.bankName} uses security measures including encryption and multi-factor authentication to protect your information.
          </p>
          <div className="mt-4 text-xs text-gray-500">
            <p>Support: <a href={`mailto:${siteConfig.contact.supportEmail}`} className="hover:text-gray-400">{siteConfig.contact.supportEmail}</a></p>
            <p>Business Inquiries: <a href={`mailto:${siteConfig.contact.businessEmail}`} className="hover:text-gray-400">{siteConfig.contact.businessEmail}</a></p>
            <p>Phone: {siteConfig.contact.phone}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;