import { useEffect, useState } from 'react';
import type { Language } from '@/types/chronicle';

const STORAGE_KEY = 'wildan-chronicle-lang';

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
  }
  return 'en';
}

export function useChronicleLanguage() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }

    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'id' : 'en'));
  };

  return {
    language,
    setLanguage,
    toggleLanguage,
  };
}
