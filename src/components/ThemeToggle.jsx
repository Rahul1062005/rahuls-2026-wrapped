import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus:outline-none ${
        compact ? 'h-8 w-8 justify-center p-0' : 'px-3 py-1.5'
      }`}
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
          {!compact && <span>Light Mode</span>}
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
          {!compact && <span>Dark Mode</span>}
        </>
      )}
    </button>
  );
}
