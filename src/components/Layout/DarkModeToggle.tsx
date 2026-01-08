import React, { useEffect, useState } from 'react';
import './DarkModeToggle.css';

export const DarkModeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) {
        const isDarkMode = stored === 'dark';
        // Apply immediately on mount
        const root = document.documentElement;
        const body = document.body;
        root.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
        body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
        return isDarkMode;
      }
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const root = document.documentElement;
      const body = document.body;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      body.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      return prefersDark;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      body.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      className="dark-mode-toggle"
      onClick={() => setIsDark(!isDark)}
      aria-label="Toggle dark mode"
    >
      <span className="dark-mode-icon">
        {isDark ? '☀️' : '🌙'}
      </span>
    </button>
  );
};

