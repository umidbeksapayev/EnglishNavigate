import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, Mic, Volume2, Trophy, Sparkles, ArrowRight, CheckCircle2, ShieldCheck, PlayCircle } from 'lucide-react';
import { INITIAL_LEVELS } from '@/lib/seed-data';

export default function LandingPage() {
  return (
    <div className="space-y-16 py-6">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-900 via-slate-900 to-slate-950 text-white p-8 sm:p-14 shadow-2xl border border-brand-800/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Oxford Navigate Methodology
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-brand-200">
            Master English from A1 to C1 Interactively
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Digitized Navigate textbooks with 11 interactive exercise types, listening audio controls, documentary videos, flashcards, and ChatGPT Speaking practice prompts.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-500 hover:from-brand-400 hover:to-cyan-400 text-white font-extrabold text-base shadow-xl shadow-brand-500/30 transition-transform active:scale-95 flex items-center gap-3"
            >
              <span>Start Learning Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/admin"
              className="px-8 py-4 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-extrabold text-base transition-all flex items-center gap-3"
            >
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Admin CMS</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-500 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">11 Exercise Types</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Multiple Choice, Fill Blanks, True/False, Matching, Drag & Drop, Sentence Ordering, Dictation, Reading, Listening, Speaking & Writing.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
            <Mic className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Speaking with ChatGPT</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Book visuals, target vocabulary, and 1-click ChatGPT Prompt Helper to practice speaking in Voice or Chat mode.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-500 flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Progress & Unit Checklist</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Real-time skill breakdown tracking, automated unit checklists, diagnostic unit tests, and level comprehensive exams.
          </p>
        </div>
      </div>

      {/* Select English Level */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-extrabold text-brand-600 dark:text-brand-400 tracking-widest">
            CEFR Curriculum
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Choose Your Learning Level
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_LEVELS.map((lvl) => (
            <Link
              key={lvl.id}
              href="/dashboard"
              className="glass-panel glass-card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4 block group"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{lvl.icon}</span>
                <span className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 font-extrabold text-xs">
                  Level {lvl.code}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                  {lvl.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {lvl.description}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-bold text-brand-600 dark:text-brand-400">
                <span>{lvl.unitCount} Units Available</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
