/**
 * Accessibility & Typography Autonomy Context
 * Manages 5 WCAG 2.2 AAA themes, typography sliders, Bionic anchors,
 * ADHD Focus Ruler, and Screen Reader live announcements.
 */

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';

export type ThemeId = 
  | 'clean-daylight'
  | 'dyslexia-cream'
  | 'midnight-focus'
  | 'low-vision-high-contrast'
  | 'colorblind-safe-calm';

export type FontFamilyChoice = 'atkinson' | 'sans' | 'mono';

export interface AccessibilitySettings {
  theme: ThemeId;
  fontSize: number; // 16 to 28 px
  lineHeight: number; // 1.4 to 2.2
  letterSpacing: number; // 0 to 3 px
  wordSpacing: number; // 0 to 6 px
  fontFamily: FontFamilyChoice;
  bionicReading: boolean;
  focusRulerEnabled: boolean;
  focusRulerHeight: number; // 40 to 120 px
  reducedMotion: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  resetToDefaults: () => void;
  rulerY: number;
  setRulerY: React.Dispatch<React.SetStateAction<number>>;
  liveAnnouncement: string;
  announceToScreenReader: (message: string) => void;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  theme: 'dyslexia-cream', // Default to dyslexia-friendly warm cream paper to prevent scotopic fatigue
  fontSize: 18,
  lineHeight: 1.75,
  letterSpacing: 0.5,
  wordSpacing: 1.0,
  fontFamily: 'atkinson',
  bionicReading: false,
  focusRulerEnabled: false,
  focusRulerHeight: 64,
  reducedMotion: false,
};

const THEME_NAMES: Record<ThemeId, string> = {
  'clean-daylight': 'Clean Daylight (High Contrast Light)',
  'dyslexia-cream': 'Dyslexia Cream (Soft Warm Paper)',
  'midnight-focus': 'Midnight Focus (True Dark Slate)',
  'low-vision-high-contrast': 'Low-Vision High Contrast (Black & Yellow)',
  'colorblind-safe-calm': 'Colorblind-Safe Calm (Okabe-Ito Palette)',
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('clearstep_a11y_settings');
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  });

  const [rulerY, setRulerY] = useState<number>(240);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const announceToScreenReader = useCallback((message: string) => {
    setLiveAnnouncement('');
    // Slight timeout so screen reader picks up the change
    setTimeout(() => {
      setLiveAnnouncement(message);
    }, 50);
  }, []);

  const updateSetting = <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings(prev => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem('clearstep_a11y_settings', JSON.stringify(next));
      } catch {
        // ignore
      }

      if (key === 'theme') {
        announceToScreenReader(`Theme changed to ${THEME_NAMES[value as ThemeId]}`);
      } else if (key === 'bionicReading') {
        announceToScreenReader(`Bionic reading focus anchors ${value ? 'enabled' : 'disabled'}`);
      } else if (key === 'focusRulerEnabled') {
        announceToScreenReader(`ADHD reading focus ruler ${value ? 'turned on' : 'turned off'}`);
      } else if (key === 'reducedMotion') {
        announceToScreenReader(`Reduced motion ${value ? 'enabled' : 'disabled'}`);
      }

      return next;
    });
  };

  const resetToDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem('clearstep_a11y_settings', JSON.stringify(DEFAULT_SETTINGS));
    } catch {
      // ignore
    }
    announceToScreenReader('Accessibility settings reset to default comfortable reading profile');
  };

  // Sync settings with body attributes and CSS variables
  useEffect(() => {
    document.body.setAttribute('data-theme', settings.theme);
    
    // Set dark class if midnight or low-vision
    if (settings.theme === 'midnight-focus' || settings.theme === 'low-vision-high-contrast') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    if (settings.reducedMotion) {
      document.body.classList.add('reduced-motion');
    } else {
      document.body.classList.remove('reduced-motion');
    }

    const fontStyle = 
      settings.fontFamily === 'atkinson'
        ? "'Atkinson Hyperlegible', sans-serif"
        : settings.fontFamily === 'mono'
        ? "'JetBrains Mono', monospace"
        : "'Plus Jakarta Sans', sans-serif";

    document.documentElement.style.setProperty('--user-font-family', fontStyle);
    document.documentElement.style.setProperty('--user-font-size', `${settings.fontSize}px`);
    document.documentElement.style.setProperty('--user-line-height', `${settings.lineHeight}`);
    document.documentElement.style.setProperty('--user-letter-spacing', `${settings.letterSpacing}px`);
    document.documentElement.style.setProperty('--user-word-spacing', `${settings.wordSpacing}px`);
  }, [settings]);

  // Mouse & Keyboard tracking for ADHD Focus Ruler
  useEffect(() => {
    if (!settings.focusRulerEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setRulerY(e.clientY);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && e.altKey) {
        setRulerY(prev => Math.min(window.innerHeight - 50, prev + 30));
        e.preventDefault();
      } else if (e.key === 'ArrowUp' && e.altKey) {
        setRulerY(prev => Math.max(50, prev - 30));
        e.preventDefault();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [settings.focusRulerEnabled]);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSetting,
        resetToDefaults,
        rulerY,
        setRulerY,
        liveAnnouncement,
        announceToScreenReader,
      }}
    >
      {children}
      {/* Polite Live Region for Screen Readers */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      {/* ADHD Focus Ruler Spotlight */}
      {settings.focusRulerEnabled && (
        <div
          className="focus-ruler-spotlight"
          style={{
            top: `${Math.max(0, rulerY - settings.focusRulerHeight / 2)}px`,
            height: `${settings.focusRulerHeight}px`,
          }}
          aria-hidden="true"
        />
      )}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
