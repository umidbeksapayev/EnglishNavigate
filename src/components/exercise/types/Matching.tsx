'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const MatchingExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const pairs: { left: string; right: string }[] = exercise.content.pairs || [];
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const rightItems = React.useMemo(() => {
    return [...pairs.map((p) => p.right)].sort(() => Math.random() - 0.5);
  }, [pairs]);

  const handleSelectRight = (rightVal: string) => {
    if (!selectedLeft || submitted) return;
    setMatches((prev) => ({ ...prev, [selectedLeft]: rightVal }));
    setSelectedLeft(null);
  };

  const isAllMatched = Object.keys(matches).length === pairs.length;

  const isCorrect = React.useMemo(() => {
    if (!isAllMatched) return false;
    return pairs.every((p) => matches[p.left] === p.right);
  }, [isAllMatched, matches, pairs]);

  const handleSubmit = () => {
    if (!isAllMatched) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Click a term on the left, then click its corresponding definition on the right to pair them.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider font-bold text-slate-400">Terms</span>
          {pairs.map((p) => {
            const isSelected = selectedLeft === p.left;
            const pairedRight = matches[p.left];

            return (
              <button
                key={p.left}
                disabled={submitted}
                onClick={() => setSelectedLeft(p.left)}
                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'bg-brand-500 text-white border-brand-600 shadow-md font-bold'
                    : pairedRight
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-slate-800 dark:text-slate-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-brand-400'
                }`}
              >
                <span>{p.left}</span>
                {pairedRight && <ArrowRight className="w-4 h-4 text-emerald-500" />}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider font-bold text-slate-400">Definitions</span>
          {rightItems.map((rVal, idx) => {
            const isAlreadyAssigned = Object.values(matches).includes(rVal);

            return (
              <button
                key={idx}
                disabled={submitted || !selectedLeft}
                onClick={() => handleSelectRight(rVal)}
                className={`w-full p-4 rounded-xl border text-left text-sm transition-all ${
                  isAlreadyAssigned
                    ? 'bg-slate-100 dark:bg-slate-800/80 border-slate-300 dark:border-slate-700 text-slate-400 line-through'
                    : selectedLeft
                    ? 'bg-white dark:bg-slate-900 border-brand-300 dark:border-brand-700 text-slate-800 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                }`}
              >
                {rVal}
              </button>
            );
          })}
        </div>
      </div>

      {!submitted ? (
        <button
          disabled={!isAllMatched}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Check Pairs
        </button>
      ) : (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
            {isCorrect ? 'All pairs correctly matched!' : 'Some pairs were incorrect. Review the vocabulary list.'}
          </div>
        </div>
      )}
    </div>
  );
};
