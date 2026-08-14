'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const FillBlanksExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const [inputVal, setInputVal] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sentenceParts = exercise.content.sentenceParts || ['', ''];

  const expectedAnswer = String(exercise.answer).trim().toLowerCase();
  const isCorrect = inputVal.trim().toLowerCase() === expectedAnswer;

  const handleSubmit = () => {
    if (!inputVal.trim()) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 leading-relaxed text-lg text-slate-800 dark:text-slate-200">
        <span>{sentenceParts[0]}</span>
        <input
          type="text"
          disabled={submitted}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type answer..."
          className={`mx-2 px-3 py-1.5 rounded-lg border text-base font-semibold transition-all outline-none ${
            submitted
              ? isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-100 dark:bg-rose-950 border-rose-500 text-rose-800 dark:text-rose-200'
              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
          }`}
        />
        <span>{sentenceParts[1]}</span>
      </div>

      {!submitted ? (
        <button
          disabled={!inputVal.trim()}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Check Blank
        </button>
      ) : (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
            {isCorrect ? 'Well done! Exact match.' : `Correct answer: "${exercise.answer}"`}
          </div>
          {exercise.explanation && (
            <p className="text-sm mt-1 opacity-90">{exercise.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
};
