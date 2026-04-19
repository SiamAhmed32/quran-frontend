"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ArabicFont = "amiri" | "noto";

export interface Settings {
  arabicFont: ArabicFont;
  arabicFontSize: number;
  translationFontSize: number;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

const defaultSettings: Settings = {
  arabicFont: "amiri",
  arabicFontSize: 28,
  translationFontSize: 16,
};

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
  isOpen: false,
  toggleSidebar: () => {},
  closeSidebar: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("quranSettings");
      if (saved) {
        setSettings({ ...defaultSettings, ...JSON.parse(saved) });
      }
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("quranSettings", JSON.stringify(settings));
    }
  }, [settings, mounted]);

  const updateSettings = (partial: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        isOpen,
        toggleSidebar: () => setIsOpen((v) => !v),
        closeSidebar: () => setIsOpen(false),
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
