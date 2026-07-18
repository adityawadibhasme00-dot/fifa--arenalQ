'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ensureAnonymousAuth, hasFirebaseConfig } from '@/lib/firebase';
import { userProfile } from '@/lib/mock-data';

type AppContextValue = {
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  language: string;
  setLanguage: (value: string) => void;
  notifications: boolean;
  setNotifications: (value: boolean) => void;
  signedIn: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [language, setLanguage] = useState(userProfile.language);
  const [notifications, setNotifications] = useState(true);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('arenalq-settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      setHighContrast(Boolean(parsed.highContrast));
      setLanguage(parsed.language ?? userProfile.language);
      setNotifications(parsed.notifications ?? true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('arenalq-settings', JSON.stringify({ highContrast, language, notifications }));
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast, language, notifications]);

  useEffect(() => {
    if (!hasFirebaseConfig) {
      setSignedIn(true);
      return;
    }
    ensureAnonymousAuth().then((user) => setSignedIn(Boolean(user))).catch(() => setSignedIn(false));
  }, []);

  const value = useMemo(() => ({ highContrast, setHighContrast, language, setLanguage, notifications, setNotifications, signedIn }), [highContrast, language, notifications, signedIn]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppSettings() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppSettings must be used within AppProvider');
  return context;
}
