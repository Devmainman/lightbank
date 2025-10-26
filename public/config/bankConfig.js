// src/config/bankConfig.js
import dpw from "../assets/dpw.png"; // ✅ Import your logo image

export const bankConfig = {
  // Bank Information
  bankName: "DePro Banker",
  bankShortName: "DP",
  bankTagline: "The future of digital banking, today.",

  // Logo Configuration
  logos: {
    primary: {
      src: dpw, // ✅ Image logo for navbar or header
      alt: "DePro Bank Logo",
    },
    footer: {
      src: dpw, // ✅ Image logo for footer
      alt: "DePro Bank Footer Logo",
    },
  },

  // Contact Information
  contact: {
    supportEmail: "support@deprobank.com",
    businessEmail: "business@deprobank.com",
    phone: "+1-555-BANK-PRO",
  },

  // Social Media
  socialMedia: [
    {
      name: "Facebook",
      icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
      url: "https://facebook.com/deprobank",
    },
    {
      name: "Twitter",
      icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
      url: "https://twitter.com/deprobank",
    },
    {
      name: "LinkedIn",
      icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2",
      url: "https://linkedin.com/company/deprobank",
    },
  ],

  // Footer Links
  footerSections: [
    {
      title: "Products",
      links: ["Personal Banking", "Business Accounts", "Wealth Management", "Credit Cards", "Loans"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Leadership", "Press", "Sustainability"],
    },
    {
      title: "Support",
      links: ["Help Center", "Contact Us", "Security", "Compliance", "Legal"],
    },
  ],

  // App Stores
  appStores: ["App Store", "Google Play"],

  // Copyright
  copyright: "2025 DePro Bank. All rights reserved.",
};

export default bankConfig;
