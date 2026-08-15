'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, BookCheck, Sparkles, BookOpen } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { Flashcards } from '@/components/vocabulary/Flashcards';

export default function VocabularyPage() {
  const store = getAppStore();
  const vocabItems = store.getVocabularyByUnit('unit-preint-1');

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-extrabold uppercase tracking-wider">
          <BookCheck className="w-4 h-4 text-purple-500" /> Navigate Pre-Intermediate: Unit 1 Wordlist
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Unit 1: Time — Vocabulary Flashcards
        </h1>
        <p className="text-sm text-slate-500 max-w-lg mx-auto">
          Master Oxford Navigate key words: time types, free-time collocations, trend changes, weather adjectives, and adventure sports terms.
        </p>
      </div>

      <Flashcards items={vocabItems} />
    </div>
  );
}
