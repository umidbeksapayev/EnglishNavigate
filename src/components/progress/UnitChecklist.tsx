'use client';

import React, { useState } from 'react';
import { CheckSquare, Square, Trophy, CheckCircle2, Sparkles } from 'lucide-react';
import { UnitChecklistItem } from '@/types/database';
import { getAppStore } from '@/lib/store';

interface Props {
  unitId: string;
}

export const UnitChecklist: React.FC<Props> = ({ unitId }) => {
  const store = getAppStore();
  const [, setTick] = useState(0);

  const checklistItems = store.getChecklistByUnit(unitId);
  const overallProgress = store.getOverallUnitProgress(unitId);

  const handleToggle = (item: UnitChecklistItem) => {
    store.toggleChecklistItem(item);
    setTick((t) => t + 1);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-200/80 dark:border-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-600 dark:text-brand-400">
            Unit Completion Mastery
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Unit Checklist & Requirements
          </h3>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/20">
          <Trophy className="w-5 h-5 text-amber-300" />
          <span>{overallProgress}% Overall</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 via-cyan-500 to-emerald-500 transition-all duration-500 rounded-full"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs font-semibold text-slate-400">
          <span>{checklistItems.filter((c) => c.isCompleted).length} / {checklistItems.length} Tasks Done</span>
          <span>{overallProgress === 100 ? 'Unit Completed!' : 'Keep going!'}</span>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2">
        {checklistItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleToggle(item)}
            className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
              item.isCompleted
                ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-slate-800 dark:text-slate-200 font-semibold'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand-400'
            }`}
          >
            <div className="flex items-center gap-3">
              {item.isCompleted ? (
                <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <span className={item.isCompleted ? 'line-through text-slate-500' : ''}>
                {item.title}
              </span>
            </div>

            <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {item.category}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
