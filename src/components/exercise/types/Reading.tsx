'use client';

import React, { useState } from 'react';
import { BookOpen, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const ReadingExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { passage, question, options } = exercise.content;
  const isCorrect = selectedOption === exercise.answer;

  const handleSubmit = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Passage Side */}
      <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-slate-800/80 border border-amber-200/60 dark:border-slate-700 space-y-3">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          Reading Passage
        </div>
        <div className="prose dark:prose-invert text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line text-sm sm:text-base">
          {passage}
        </div>
      </div>

      {/* Questions Side */}
      <div className="space-y-6">
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
          <h3 className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
            {question}
          </h3>
        </div>

        <div className="space-y-2">
          {options.map((option: string, idx: number) => {
            let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-400";

            if (submitted) {
              if (option === exercise.answer) {
                btnStyle = "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold";
              } else if (option === selectedOption && !isCorrect) {
                btnStyle = "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300";
              }
            } else if (selectedOption === option) {
              btnStyle = "bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-700 dark:text-brand-300 font-semibold";
            }

            return (
              <button
                key={idx}
                disabled={submitted}
                onClick={() => setSelectedOption(option)}
                className={`w-full p-4 rounded-xl border text-left text-sm flex items-center justify-between transition-all ${btnStyle}`}
              >
                <span>{option}</span>
                {submitted && option === exercise.answer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {submitted && option === selectedOption && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <button
            disabled={!selectedOption}
            onClick={handleSubmit}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Check Answer
          </button>
        ) : (
          <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
              {isCorrect ? 'Correct Reading Comprehension!' : 'Incorrect reading selection.'}
            </div>
            {exercise.explanation && (
              <p className="text-sm mt-1 opacity-90">{exercise.explanation}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
