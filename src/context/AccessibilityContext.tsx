'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AccessibilitySettings } from '@/lib/types';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  setTextScale: (scale: 'normal' | 'large' | 'xlarge') => void;
  setContrast: (contrast: 'normal' | 'high' | 'yellow-black') => void;
  setFontSpacing: (spacing: 'normal' | 'wide' | 'extra-wide') => void;
  setReducedMotion: (reduce: boolean) => void;
  setDyslexicFont: (dyslexic: boolean) => void;
  setReadingLine: (line: boolean) => void;
  resetAll: () => void;
  isToolbarOpen: boolean;
  setIsToolbarOpen: (open: boolean) => void;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  textScale: 'normal',
  contrast: 'normal',
  fontSpacing: 'normal',
  reducedMotion: false,
  dyslexicFont: false,
  readingLine: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [isToolbarOpen, setIsToolbarOpen] = useState(false);
  const [mouseY, setMouseY] = useState(0);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('oci_accessibility_settings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to LocalStorage and update HTML classes
  useEffect(() => {
    try {
      localStorage.setItem('oci_accessibility_settings', JSON.stringify(settings));
    } catch {
      // ignore
    }

    const root = document.documentElement;

    // 1. Text scale
    root.classList.remove('text-scale-large', 'text-scale-xlarge');
    if (settings.textScale === 'large') root.classList.add('text-scale-large');
    if (settings.textScale === 'xlarge') root.classList.add('text-scale-xlarge');

    // 2. Contrast
    root.classList.remove('contrast-high', 'contrast-yellow-black');
    if (settings.contrast === 'high') root.classList.add('contrast-high');
    if (settings.contrast === 'yellow-black') root.classList.add('contrast-yellow-black');

    // 3. Spacing
    root.classList.remove('spacing-wide', 'spacing-extra-wide');
    if (settings.fontSpacing === 'wide') root.classList.add('spacing-wide');
    if (settings.fontSpacing === 'extra-wide') root.classList.add('spacing-extra-wide');

    // 4. Reduced Motion
    if (settings.reducedMotion) {
      root.classList.add('motion-reduced');
    } else {
      root.classList.remove('motion-reduced');
    }

    // 5. Dyslexic friendly
    if (settings.dyslexicFont) {
      root.classList.add('font-dyslexic');
    } else {
      root.classList.remove('font-dyslexic');
    }
  }, [settings]);

  // Track mouse for Reading Line
  useEffect(() => {
    if (!settings.readingLine) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [settings.readingLine]);

  const setTextScale = (scale: 'normal' | 'large' | 'xlarge') => {
    setSettings((prev) => ({ ...prev, textScale: scale }));
  };

  const setContrast = (contrast: 'normal' | 'high' | 'yellow-black') => {
    setSettings((prev) => ({ ...prev, contrast }));
  };

  const setFontSpacing = (spacing: 'normal' | 'wide' | 'extra-wide') => {
    setSettings((prev) => ({ ...prev, fontSpacing: spacing }));
  };

  const setReducedMotion = (reduce: boolean) => {
    setSettings((prev) => ({ ...prev, reducedMotion: reduce }));
  };

  const setDyslexicFont = (dyslexic: boolean) => {
    setSettings((prev) => ({ ...prev, dyslexicFont: dyslexic }));
  };

  const setReadingLine = (line: boolean) => {
    setSettings((prev) => ({ ...prev, readingLine: line }));
  };

  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        setTextScale,
        setContrast,
        setFontSpacing,
        setReducedMotion,
        setDyslexicFont,
        setReadingLine,
        resetAll,
        isToolbarOpen,
        setIsToolbarOpen,
      }}
    >
      {children}
      {settings.readingLine && (
        <div
          className="pointer-events-none fixed left-0 right-0 z-[9999] h-8 bg-amber-400/25 border-y-2 border-amber-600 transition-all duration-75"
          style={{ top: `${mouseY - 16}px` }}
          aria-hidden="true"
        />
      )}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
