'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Compass, Trophy, Settings, ShieldCheck, Sparkles, Moon, Sun, Menu, X, PlayCircle, BookCheck } from 'lucide-react';
import { getAppStore } from '@/lib/store';

export const Navbar: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const store = getAppStore();
  const progress = store.getProgress();
  const currentUnit = store.getUnitById(progress.currentUnitId);
  const unitProgress = currentUnit ? store.getOverallUnitProgress(currentUnit.id) : 0;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 glass-panel border-b transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-cyan-600 dark:from-brand-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Navigate
            </span>
            <span className="text-xs block text-slate-500 dark:text-slate-400 font-medium">English Learning Platform</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-700/80">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <Compass className="w-4 h-4 text-brand-500" />
            Dashboard
          </Link>

          <Link
            href="/units/unit-b1-1"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" />
            Learn Units
          </Link>

          <Link
            href="/vocabulary"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <BookCheck className="w-4 h-4 text-purple-500" />
            Vocabulary
          </Link>

          <Link
            href="/admin"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            Admin CMS
          </Link>
        </nav>

        {/* Right Status Actions */}
        <div className="flex items-center gap-3">
          {/* Progress Indicator pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Unit 1: {unitProgress}%</span>
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800">
          <Link
            href="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Compass className="w-5 h-5 text-brand-500" />
            Dashboard
          </Link>
          <Link
            href="/units/unit-b1-1"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="w-5 h-5 text-emerald-500" />
            Learn Units
          </Link>
          <Link
            href="/vocabulary"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BookCheck className="w-5 h-5 text-purple-500" />
            Vocabulary
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ShieldCheck className="w-5 h-5 text-amber-500" />
            Admin CMS
          </Link>
        </div>
      )}
    </header>
  );
};
