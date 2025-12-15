import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppSettings, ThemeContextType, COLORS } from '../types';

const defaultSettings: AppSettings = {
  primaryColor: COLORS.Green,
  darkMode: true,
  profession: '',
  vibe: 'calm',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleChat = (isOpen?: boolean) => {
    setIsChatOpen(prev => isOpen !== undefined ? isOpen : !prev);
  };

  // Apply CSS variable for Tailwind
  useEffect(() => {
    document.documentElement.style.setProperty('--color-primary', settings.primaryColor);
    
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [settings.primaryColor, settings.darkMode]);

  return (
    <ThemeContext.Provider value={{ settings, updateSettings, isChatOpen, toggleChat }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};