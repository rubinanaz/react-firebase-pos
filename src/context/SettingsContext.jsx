import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from './AuthContext';
import { defaultSettings } from '../data/mockData';
const SettingsContext = createContext(null);
const SETTINGS_DOC = 'store';

export function SettingsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [settings, setSettings] = useState({ ...defaultSettings });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setSettings({ ...defaultSettings });
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const unsub = onSnapshot(doc(db, 'settings', SETTINGS_DOC), (snap) => {
      if (snap.exists()) {
        setSettings({ ...defaultSettings, ...snap.data() });
      } else {
        setDoc(doc(db, 'settings', SETTINGS_DOC), defaultSettings);
      }
      setLoading(false);
    });

    return unsub;
  }, [isAuthenticated]);

  const updateSettings = useCallback(
    async (updates) => {
      const next = { ...settings, ...updates };
      setSettings(next);
      if (isAuthenticated) {
        await setDoc(doc(db, 'settings', SETTINGS_DOC), next, { merge: true });
      }
    },
    [settings, isAuthenticated]
  );

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
