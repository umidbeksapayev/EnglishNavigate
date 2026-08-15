'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Award, CheckCircle2, XCircle, Sparkles, RefreshCw, Trophy } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import confetti from 'canvas-confetti';

const UNIT_1_TEST_QUESTIONS = [
  {
    id: 'tq1',
    question: 'Which question follows the correct word order in the past simple (Question Word + Auxiliary + Subject + Verb)?',
    options: [
      'When did you last see your older relatives?',
      'When you did see your older relatives last?',
      'When did see you your older relatives last?',
      'When saw you your older relatives last?'
    ],
    answer: 'When did you last see your older relatives?',
    skill: 'Grammar: Question Forms'
  },
  {
    id: 'tq2',
    question: 'According to Haruki Murakami (Lesson 1.2), why does he run every single day?',
    options: [
      'Because physical discipline helps him maintain consistency as a novelist.',
      'Because he wants to win the Olympic marathon.',
      'Because his doctor ordered him to never sit down.',
      'Because he dislikes writing novels.'
    ],
    answer: 'Because physical discipline helps him maintain consistency as a novelist.',
    skill: 'Listening & Reading'
  },
  {
    id: 'tq3',
    question: 'Where does an adverb of frequency (usually, always) go with the verb "to be"?',
    options: [
      'AFTER the verb to be (e.g., "He is never worried").',
      'BEFORE the verb to be (e.g., "He never is worried").',
      'At the very end of the sentence only.',
      'In front of the question mark.'
    ],
    answer: 'AFTER the verb to be (e.g., "He is never worried").',
    skill: 'Grammar: Frequency Adverbs'
  },
  {
    id: 'tq4',
    question: 'Which phrase is an incorrect collocation with the verb "have"?',
    options: [
      'have shopping',
      'have a lie-in',
      'have an early night',
      'have a family meal'
    ],
    answer: 'have shopping',
    skill: 'Vocabulary: Collocations'
  },
  {
    id: 'tq5',
    question: 'Which of the following sentences uses the word "record" as a NOUN?',
    options: [
      'The athlete set a new world record.',
      'Please record the audio lecture for me.',
      'They will record their interview tomorrow.',
      'She records her daily expenses every evening.'
    ],
    answer: 'The athlete set a new world record.',
    skill: 'Vocabulary: Nouns & Verbs'
  },
  {
    id: 'tq6',
    question: 'How do you politely disagree with someone while acknowledging their point?',
    options: [
      'I see your point, but I still think...',
      'You are completely wrong!',
      'I do not care about your opinion.',
      'That makes no sense at all.'
    ],
    answer: 'I see your point, but I still think...',
    skill: 'Functional Language: Opinions'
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

  const isAllAnswered = Object.keys(userAnswers).length === UNIT_1_TEST_QUESTIONS.length;

  const score = UNIT_1_TEST_QUESTIONS.reduce((acc, q) => {
    return userAnswers[q.id] === q.answer ? acc + 1 : acc;
  }, 0);

  const accuracy = Math.round((score / UNIT_1_TEST_QUESTIONS.length) * 100);

  const handleSubmit = () => {
    setIsSubmitted(true);
    store.recordTestScore('unit-preint-1', score, UNIT_1_TEST_QUESTIONS.length);

    try {
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.7 } });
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

      {/* Header */}
      <div className="p-8 rounded-3xl bg-slate-950 text-white space-y-3 shadow-xl border border-slate-800">
        <span className="text-xs font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
          <Award className="w-4 h-4" /> Navigate B1 Pre-Intermediate Assessment
        </span>
        <h1 className="text-3xl font-black">Unit 1: Time — Diagnostic Test</h1>
        <p className="text-xs text-slate-300">
          6 comprehensive questions evaluating your mastery of question forms, frequency adverbs, nouns/verbs, and polite opinion expressions.
        </p>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6">
          {UNIT_1_TEST_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                  Question {idx + 1} • {q.skill}
                </span>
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
                          ? 'bg-brand-600 text-white border-brand-700 font-bold shadow-md'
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
            <Sparkles className="w-5 h-5" /> Submit Unit 1 Diagnostic Test
          </button>
        </div>
      ) : (
        /* Results View */
        <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto shadow-inner">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Unit 1 Assessment Report</h2>
            <p className="text-sm text-slate-500">Navigate B1 Pre-Intermediate: Unit 1 Time</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
              <span className="text-xs text-slate-400 font-bold uppercase">Score</span>
              <div className="text-2xl font-black text-brand-500">{score} / {UNIT_1_TEST_QUESTIONS.length}</div>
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
              <div className="text-2xl font-black text-rose-500">{UNIT_1_TEST_QUESTIONS.length - score}</div>
            </div>
          </div>

          <button
            onClick={() => router.push('/dashboard')}
            className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all shadow-md"
          >
            Return to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
