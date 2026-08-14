'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, RotateCcw } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const SentenceOrderingExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const originalWords: string[] = exercise.content.words || [];
  const [availableWords, setAvailableWords] = useState<string[]>(originalWords);
  const [orderedWords, setOrderedWords] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const currentSentence = orderedWords.join(' ');
  const targetSentence = String(exercise.answer).trim();
  const isCorrect = currentSentence === targetSentence;

  const handleAddWord = (word: string, idx: number) => {
    if (submitted) return;
    setOrderedWords([...orderedWords, word]);
    setAvailableWords(availableWords.filter((_, i) => i !== idx));
  };

  const handleRemoveWord = (word: string, idx: number) => {
    if (submitted) return;
    setAvailableWords([...availableWords, word]);
    setOrderedWords(orderedWords.filter((_, i) => i !== idx));
  };

  const handleReset = () => {
    if (submitted) return;
    setAvailableWords(originalWords);
    setOrderedWords([]);
  };

  const handleSubmit = () => {
    if (availableWords.length > 0) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Click the words below in the correct order to construct a complete sentence.
      </p>

      {/* Ordered Drop Zone */}
      <div className="p-5 rounded-2xl min-h-[90px] bg-slate-50 dark:bg-slate-800/80 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap gap-2 items-center">
        {orderedWords.length === 0 ? (
          <span className="text-sm text-slate-400 italic">Select words to place them here...</span>
        ) : (
          orderedWords.map((word, idx) => (
            <button
              key={idx}
              disabled={submitted}
              onClick={() => handleRemoveWord(word, idx)}
              className="px-3.5 py-2 rounded-xl bg-brand-500 text-white font-semibold text-sm shadow-md hover:bg-brand-600 transition-transform active:scale-95"
            >
              {word}
            </button>
          ))
        )}
      </div>

      {/* Word Options */}
      <div className="flex flex-wrap gap-2 justify-center">
        {availableWords.map((word, idx) => (
          <button
            key={idx}
            disabled={submitted}
            onClick={() => handleAddWord(word, idx)}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium text-sm shadow-sm hover:border-brand-400 hover:scale-105 transition-all"
          >
            {word}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          disabled={submitted || orderedWords.length === 0}
          onClick={handleReset}
          className="px-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition-all flex items-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        {!submitted ? (
          <button
            disabled={availableWords.length > 0}
            onClick={handleSubmit}
            className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Check Order
          </button>
        ) : (
          <div className={`flex-1 p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
              {isCorrect ? 'Perfect sentence structure!' : `Correct order: "${targetSentence}"`}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
