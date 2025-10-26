import { useState, useEffect } from 'react';
// import defaultConfig from '../../public/config/bankConfig';
import defaultConfig from '../../public/config/site-config.json';

export const useBankConfig = () => {
  const [config, setConfig] = useState(defaultConfig);
  const [loading, setLoading] = useState(false); // Start with false since we have default

  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Use absolute path to ensure we find the config file
        const response = await fetch('/config/site-config.json');
        if (response.ok) {
          const externalConfig = await response.json();
          console.log('Loaded external config:', externalConfig); // Debug log
          setConfig(prevConfig => ({
            ...prevConfig,
            ...externalConfig,
            logos: {
              ...prevConfig.logos,
              ...externalConfig.logos
            },
            contact: {
              ...prevConfig.contact,
              ...externalConfig.contact
            },
            socialMedia: externalConfig.socialMedia || prevConfig.socialMedia,
            footerSections: externalConfig.footerSections || prevConfig.footerSections,
            appStores: externalConfig.appStores || prevConfig.appStores
          }));
        } else {
          console.warn('External config not found, using default configuration');
        }
      } catch (error) {
        console.warn('Failed to load external config, using default:', error);
      } finally {
        setLoading(false);
      }
    };

    loadConfig();
  }, []);

  return { config, loading };
};