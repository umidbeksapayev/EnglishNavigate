'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Award, CheckCircle2, XCircle, Sparkles, RefreshCw, Trophy } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import confetti from 'canvas-confetti';

const TEST_QUESTIONS = [
  {
    id: 'tq1',
    question: 'Which sentence correctly describes an ongoing lifestyle trend?',
    options: [
      'More people are working remotely nowadays.',
      'More people worked remotely nowadays.',
      'More people work remotely yesterday.',
      'More people was working remotely nowadays.'
    ],
    answer: 'More people are working remotely nowadays.',
    skill: 'Grammar'
  },
  {
    id: 'tq2',
    question: 'What is the definition of "Digital Detox"?',
    options: [
      'Taking a break from electronic devices',
      'Buying new electronic hardware',
      'Cleaning your phone screen with soap',
      'Upgrading your Wi-Fi router'
    ],
    answer: 'Taking a break from electronic devices',
    skill: 'Vocabulary'
  },
  {
    id: 'tq3',
    question: 'According to Dr. Sarah, when is it recommended to turn off notifications?',
    options: [
      'After 8 PM to rest your brain before sleep',
      'During breakfast only',
      'Never',
      'At 3 PM every afternoon'
    ],
    answer: 'After 8 PM to rest your brain before sleep',
    skill: 'Listening'
  },
  {
    id: 'tq4',
    question: 'Why are micro-habits effective for daily routines?',
    options: [
      'They eliminate friction and build permanent behavioral changes.',
      'They require 3 hours of intense workout.',
      'They are impossible to form.',
      'They require hiring a personal assistant.'
    ],
    answer: 'They eliminate friction and build permanent behavioral changes.',
    skill: 'Reading'
  }
];

export default function TestPage() {
  const router = useRouter();
  const store = getAppStore();
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelect = (qId: string, option: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const isAllAnswered = Object.keys(userAnswers).length === TEST_QUESTIONS.length;

  const score = TEST_QUESTIONS.reduce((acc, q) => {
    return userAnswers[q.id] === q.answer ? acc + 1 : acc;
  }, 0);

  const accuracy = Math.round((score / TEST_QUESTIONS.length) * 100);

  const handleSubmit = () => {
    setIsSubmitted(true);
    store.recordTestScore('unit-b1-1', score, TEST_QUESTIONS.length);

    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    } catch (e) {}
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-3 shadow-xl">
        <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
          <Award className="w-4 h-4" /> Comprehensive Unit Diagnostic Test
        </span>
        <h1 className="text-3xl font-extrabold">Unit 1 Assessment Test</h1>
        <p className="text-xs text-slate-300">Answer all questions to evaluate your English mastery across Grammar, Vocabulary, Reading & Listening.</p>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6">
          {TEST_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-500 uppercase">Question {idx + 1} • {q.skill}</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white leading-relaxed">{q.question}</h3>
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = userAnswers[q.id] === opt;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelect(q.id, opt)}
                      className={`w-full p-4 rounded-xl border text-left text-sm transition-all ${
                        isSelected
                          ? 'bg-brand-500 text-white border-brand-600 font-bold shadow-md'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-brand-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            disabled={!isAllAnswered}
            onClick={handleSubmit}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 text-white font-extrabold text-base shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" /> Submit Diagnostic Test
          </button>
        </div>
      ) : (
        /* Results View */
        <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto shadow-inner">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Diagnostic Score Report</h2>
            <p className="text-sm text-slate-500">Unit 1 Assessment Results</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
              <span className="text-xs text-slate-400 font-bold uppercase">Score</span>
              <div className="text-2xl font-black text-brand-500">{score} / {TEST_QUESTIONS.length}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
              <span className="text-xs text-slate-400 font-bold uppercase">Accuracy</span>
              <div className="text-2xl font-black text-emerald-500">{accuracy}%</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
              <span className="text-xs text-slate-400 font-bold uppercase">Correct</span>
              <div className="text-2xl font-black text-emerald-500">{score}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
              <span className="text-xs text-slate-400 font-bold uppercase">Wrong</span>
              <div className="text-2xl font-black text-rose-500">{TEST_QUESTIONS.length - score}</div>
            </div>
          </div>

          <button
            onClick={() => router.push('/dashboard')}
            className="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold transition-all"
          >
            Return to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
