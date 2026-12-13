import React, { createContext, useContext, useEffect, useState } from 'react';

export const BG_PALETTES = [
  { id: 'burgundy', label: 'Velvet Burgundy', darkSwatch: '#22141a', lightSwatch: '#f6eff1' },
  { id: 'navy', label: 'Midnight Navy', darkSwatch: '#10192b', lightSwatch: '#eef2f7' },
  { id: 'forest', label: 'Forest Pine', darkSwatch: '#11201c', lightSwatch: '#edf3f0' },
  { id: 'espresso', label: 'Warm Espresso', darkSwatch: '#1c1614', lightSwatch: '#f4efe6' },
  { id: 'plum', label: 'Charcoal Plum', darkSwatch: '#1b1626', lightSwatch: '#f2eff7' },
];

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  palette: 'burgundy',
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
      const saved = localStorage.getItem('wrapped-palette');
      return BG_PALETTES.some((p) => p.id === saved) ? saved : 'burgundy';
    } catch {
      return 'burgundy';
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
      localStorage.setItem('wrapped-palette', palette);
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
