import React, { createContext, useState, useContext, useMemo } from 'react';
import { useSupabaseData } from './SupabaseContext';
import { translations as fallbackTranslations } from '@/lib/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const { translations: dbTranslations, loading } = useSupabaseData();

  const translations = useMemo(() => {
    if (loading || !dbTranslations || dbTranslations.length === 0) {
      return fallbackTranslations;
    }
    
    const formattedTranslations = {};
    dbTranslations.forEach(item => {
      const keys = item.key.split('.');
      let current = formattedTranslations;
      keys.forEach((key, index) => {
        if (index === keys.length - 1) {
          current[key] = { en: item.en, si: item.si, ta: item.ta };
        } else {
          current[key] = current[key] || {};
          current = current[key];
        }
      });
    });
    return formattedTranslations;

  }, [dbTranslations, loading]);

  const getTranslation = (key, lang) => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      value = value?.[k];
      if (!value) return key;
    }
    
    return value?.[lang] || value?.en || key;
  };

  const value = useMemo(() => ({
    language,
    setLanguage,
    getTranslation,
    translations,
  }), [language, translations]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};