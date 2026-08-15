'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Compass, Trophy, Settings, ShieldCheck, Sparkles, Moon, Sun, Menu, X, PlayCircle, BookCheck, Layers, ChevronDown } from 'lucide-react';
import { getAppStore } from '@/lib/store';

export const Navbar: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [levelDropdownOpen, setLevelDropdownOpen] = useState(false);

  const store = getAppStore();
  const progress = store.getProgress();
  const levels = store.getLevels();
  const currentLevel = store.getLevelById(progress.currentLevelId) || levels[1];
  const currentUnit = store.getUnitById(progress.currentUnitId) || store.getUnitsByLevel(currentLevel.id)[0];
  const unitProgress = currentUnit ? store.getOverallUnitProgress(currentUnit.id) : 0;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-700 to-cyan-700 dark:from-brand-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Navigate
              </span>
              <span className="px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-[10px] font-black uppercase tracking-wider">
                {currentLevel.code}
              </span>
            </div>
            <span className="text-[11px] block text-slate-500 dark:text-slate-400 font-medium">Oxford English Learning</span>
          </div>
        </Link>

        {/* Level Selector Dropdown Pill */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setLevelDropdownOpen(!levelDropdownOpen)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all"
          >
            <span>{currentLevel.icon} {currentLevel.title}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {levelDropdownOpen && (
            <div className="absolute top-10 left-0 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-fadeIn">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 px-3 py-1.5 block">Select CEFR Level</span>
              {levels.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => {
                    store.setCurrentNavigation(lvl.id, 'unit-preint-1', 'lesson-1-1');
                    setLevelDropdownOpen(false);
                    window.location.href = '/dashboard';
                  }}
                  className={`w-full p-2.5 rounded-xl text-left text-xs flex items-center justify-between transition-colors ${
                    lvl.id === currentLevel.id
                      ? 'bg-brand-500 text-white font-bold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{lvl.icon}</span>
                    <span>{lvl.code} — {lvl.title}</span>
                  </div>
                  {lvl.id === 'level-a2' && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold">Active</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-700/80">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <Compass className="w-4 h-4 text-brand-500" />
            Dashboard
          </Link>

          <Link
            href={`/units/${currentUnit.id}`}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" />
            Unit 1: Time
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
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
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
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 space-y-2 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800">
          <Link
            href="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Compass className="w-5 h-5 text-brand-500" />
            Dashboard
          </Link>
          <Link
            href={`/units/${currentUnit.id}`}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="w-5 h-5 text-emerald-500" />
            Unit 1: Time
          </Link>
          <Link
            href="/vocabulary"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BookCheck className="w-5 h-5 text-purple-500" />
            Vocabulary Flashcards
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
