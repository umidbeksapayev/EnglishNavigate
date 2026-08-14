'use client';

import React from 'react';
import { SkillType } from '@/types/database';
import { BookOpen, Mic, Volume2, PenTool, Tv, CheckSquare, Sparkles, Award } from 'lucide-react';

interface Props {
  skillProgress: Record<SkillType, number>;
}

export const SkillProgressMatrix: React.FC<Props> = ({ skillProgress }) => {
  const skills: { type: SkillType; icon: any; color: string }[] = [
    { type: 'Vocabulary', icon: BookOpen, color: 'from-purple-500 to-indigo-500' },
    { type: 'Grammar', icon: Sparkles, color: 'from-brand-500 to-cyan-500' },
    { type: 'Listening', icon: Volume2, color: 'from-cyan-500 to-blue-500' },
    { type: 'Speaking', icon: Mic, color: 'from-emerald-500 to-teal-500' },
    { type: 'Reading', icon: BookOpen, color: 'from-amber-500 to-orange-500' },
    { type: 'Writing', icon: PenTool, color: 'from-rose-500 to-pink-500' },
    { type: 'Video', icon: Tv, color: 'from-violet-500 to-purple-500' },
    { type: 'Test', icon: Award, color: 'from-yellow-500 to-amber-500' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {skills.map(({ type, icon: Icon, color }) => {
        const pct = skillProgress[type] || 0;

        return (
          <div
            key={type}
            className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${color} text-white flex items-center justify-center shadow-md`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100">{pct}%</span>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">{type}</span>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1.5">
                <div
                  className={`h-full bg-gradient-to-r ${color} transition-all duration-500 rounded-full`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
