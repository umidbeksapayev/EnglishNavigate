'use client';

import React, { useState } from 'react';
import { PenTool, CheckCircle2, Sparkles, FileText } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const WritingExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const [essayText, setEssayText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { minWords, maxWords, promptText, checklist } = exercise.content;
  
  const wordsArray = essayText.trim().split(/\s+/).filter(Boolean);
  const wordCount = wordsArray.length;

  const isWordCountValid = wordCount >= (minWords || 50);

  const handleSubmit = () => {
    if (!isWordCountValid) return;
    setSubmitted(true);
    onComplete(true);
  };

  return (
    <div className="space-y-6">
      {/* Prompt Card */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
            <PenTool className="w-4 h-4" /> Writing Task
          </span>
          <span className="text-xs text-slate-500 font-medium">
            Target: {minWords || 50}–{maxWords || 150} words
          </span>
        </div>
        <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
          {promptText}
        </p>

        {/* Checklist */}
        {checklist && checklist.length > 0 && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Writing Guidelines:</span>
            <ul className="space-y-1">
              {checklist.map((item: string, idx: number) => (
                <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Your Response:</label>
          <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-full ${
            isWordCountValid ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
          }`}>
            Word Count: {wordCount} / {minWords || 50} min
          </span>
        </div>

        <textarea
          rows={7}
          disabled={submitted}
          value={essayText}
          onChange={(e) => setEssayText(e.target.value)}
          placeholder="Start writing your response here..."
          className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500 text-base leading-relaxed"
        />
      </div>

      {!submitted ? (
        <button
          disabled={!isWordCountValid}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Submit Writing Task
        </button>
      ) : (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Writing task submitted successfully! Great work developing your writing skills.
        </div>
      )}
    </div>
  );
};
