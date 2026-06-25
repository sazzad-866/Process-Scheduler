import { useState, useEffect } from 'react';

const STORAGE_KEY = 'scheduler-dark-mode';

/**
 * Dark mode hook with localStorage persistence and system preference fallback.
 */
export function useDarkMode() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEY, String(darkMode));
  }, [darkMode]);

  const toggle = () => setDarkMode((prev) => !prev);

  return { darkMode, toggle, setDarkMode };
}
