import React from 'react';
import { ShieldCheck, Sparkles, Cpu } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="bg-forest-800 dark:bg-surface-cardDark text-white shadow-xl sticky top-0 z-30 border-b border-forest-600/30 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          {/* Logo and Tagline */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg shadow-forest-900/40 group hover:scale-105 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-black tracking-tight text-white">
                  Resolve<span className="text-amberAccent-500">IQ</span>
                </h1>
                
                {/* Shiny Glowing AI Badge */}
                <span className="relative inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-white/15 border border-white/25 text-emerald-100 shadow-sm backdrop-blur-md overflow-hidden group">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]"></span>
                  <Sparkles className="w-3.5 h-3.5 text-amberAccent-500 animate-pulse" />
                  <span>AI-Powered</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 font-medium tracking-wide">
                Every voice heard. Every issue resolved.
              </p>
            </div>
          </div>

          {/* Controls: AI Triage Badge, Theme Toggle & Details */}
          <div className="flex items-center gap-3 self-start sm:self-center">
            <ThemeToggle />

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 border border-white/15 text-xs font-semibold text-white shadow-inner backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amberAccent-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amberAccent-500"></span>
              </span>
              <span className="hidden sm:inline">AI Triage Active</span>
            </div>

            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-emerald-100 backdrop-blur-sm">
              <Cpu className="w-3.5 h-3.5 text-amberAccent-500" />
              <span>Spring Boot 3 + Gemini</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
