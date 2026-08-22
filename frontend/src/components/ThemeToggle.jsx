import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Monitor } from 'lucide-react';

export default function ThemeToggle({ compact = false }) {
  const { themeMode, setThemeMode } = useTheme();

  return (
    <div className="inline-flex items-center p-1 rounded-full bg-slate-200/80 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 shadow-inner backdrop-blur-md">
      <button
        type="button"
        onClick={() => setThemeMode('light')}
        aria-label="Switch to Light theme"
        title="Light Mode"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          themeMode === 'light'
            ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-500/20'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
        {!compact && <span className="hidden sm:inline text-[11px]">Light</span>}
      </button>

      <button
        type="button"
        onClick={() => setThemeMode('dark')}
        aria-label="Switch to Dark theme"
        title="Dark Mode"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          themeMode === 'dark'
            ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400/30'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
        {!compact && <span className="hidden sm:inline text-[11px]">Dark</span>}
      </button>

      <button
        type="button"
        onClick={() => setThemeMode('system')}
        aria-label="Switch to System theme"
        title="System Preference"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          themeMode === 'system'
            ? 'bg-slate-900 dark:bg-slate-700 text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Monitor className="w-3.5 h-3.5" />
        {!compact && <span className="hidden sm:inline text-[11px]">Auto</span>}
      </button>
    </div>
  );
}
