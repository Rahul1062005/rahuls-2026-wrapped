import React, { createContext, useContext, useEffect, useState } from 'react';

export const BG_PALETTES = [
  { id: 'umber', label: 'Warm Umber', darkSwatch: '#1a1614', lightSwatch: '#f4efe7' },
  { id: 'burgundy', label: 'Velvet Burgundy', darkSwatch: '#22141a', lightSwatch: '#f6eff1' },
  { id: 'forest', label: 'Forest Pine', darkSwatch: '#121f1b', lightSwatch: '#edf3f0' },
  { id: 'plum', label: 'Charcoal Plum', darkSwatch: '#1b1626', lightSwatch: '#f2eff7' },
];

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  palette: 'umber',
  setPalette: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('wrapped-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [palette, setPalette] = useState(() => {
    try {
      const saved = localStorage.getItem('wrapped-palette-v2');
      return BG_PALETTES.some((p) => p.id === saved) ? saved : 'umber';
    } catch {
      return 'umber';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('wrapped-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    try {
      localStorage.setItem('wrapped-palette-v2', palette);
    } catch {
      // ignore storage restrictions
    }
  }, [palette]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, palette, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
