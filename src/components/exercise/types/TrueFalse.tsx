'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, Check, X } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const TrueFalseExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const [selected, setSelected] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const statement = exercise.content.statement;

  const isCorrect = selected === exercise.answer;

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
        <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block mb-2">Statement</span>
        <p className="text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
          "{statement}"
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          disabled={submitted}
          onClick={() => setSelected(true)}
          className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selected === true
              ? 'bg-emerald-500 text-white border-emerald-600 shadow-lg shadow-emerald-500/25 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
          }`}
        >
          <Check className="w-8 h-8" />
          <span className="font-bold text-lg">TRUE</span>
        </button>

        <button
          disabled={submitted}
          onClick={() => setSelected(false)}
          className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selected === false
              ? 'bg-rose-500 text-white border-rose-600 shadow-lg shadow-rose-500/25 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-rose-400'
          }`}
        >
          <X className="w-8 h-8" />
          <span className="font-bold text-lg">FALSE</span>
        </button>
      </div>

      {!submitted ? (
        <button
          disabled={selected === null}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Submit Answer
        </button>
      ) : (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
            {isCorrect ? 'Correct!' : `Incorrect. The statement is ${exercise.answer ? 'True' : 'False'}.`}
          </div>
          {exercise.explanation && (
            <p className="text-sm mt-1 opacity-90">{exercise.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
};
