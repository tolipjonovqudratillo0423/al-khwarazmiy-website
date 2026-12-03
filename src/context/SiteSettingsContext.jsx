import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PAGE_CONTENT } from '../data/pageContent';

const DEFAULT_SITE_SETTINGS = {
  visualEffects: {
    snowEnabled: true,
    mathEnabled: true
  },
  pageContent: DEFAULT_PAGE_CONTENT
};

const SiteSettingsContext = createContext(null);

function normalizeSiteSettings(siteInfo = {}) {
  return {
    ...siteInfo,
    visualEffects: {
      ...DEFAULT_SITE_SETTINGS.visualEffects,
      ...(siteInfo.visualEffects || {})
    },
    pageContent: Object.fromEntries(
      Object.entries(DEFAULT_PAGE_CONTENT).map(([page, defaults]) => [
        page,
        { ...defaults, ...(siteInfo.pageContent?.[page] || {}) }
      ])
    )
  };
}

export function SiteSettingsProvider({ children }) {
  const [siteInfo, setSiteInfo] = useState(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    let active = true;

    fetch('/api/site-info')
      .then((response) => {
        if (!response.ok) throw new Error(`Site settings request failed: ${response.status}`);
        return response.json();
      })
      .then((result) => {
        if (active && result.success && result.data) {
          setSiteInfo(normalizeSiteSettings(result.data));
        }
      })
      .catch((error) => {
        console.error('Unable to load public site settings:', error);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateSiteInfo = useCallback((updates) => {
    setSiteInfo((current) => normalizeSiteSettings({ ...current, ...updates }));
  }, []);

  const value = useMemo(() => ({ siteInfo, updateSiteInfo }), [siteInfo, updateSiteInfo]);

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);
  if (!context) throw new Error('useSiteSettings must be used within SiteSettingsProvider');
  return context;
}

export { DEFAULT_SITE_SETTINGS, normalizeSiteSettings };
