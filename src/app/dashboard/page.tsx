'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Compass, BookOpen, Trophy, ArrowRight, PlayCircle, CheckCircle2, Award, Sparkles, BookCheck, ShieldCheck } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { SkillProgressMatrix } from '@/components/progress/SkillProgressMatrix';
import { UnitChecklist } from '@/components/progress/UnitChecklist';

export default function StudentDashboard() {
  const store = getAppStore();
  const progress = store.getProgress();
  const currentUnit = store.getUnitById(progress.currentUnitId) || store.getUnitsByLevel('level-b1')[0];
  const unitProgress = currentUnit ? store.getOverallUnitProgress(currentUnit.id) : 0;
  const lessons = store.getLessonsByUnit(currentUnit.id);

  return (
    <div className="space-y-10 py-4 animate-fadeIn">
      {/* Top Welcome & Continue Learning Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-900 via-brand-800 to-cyan-900 text-white p-8 sm:p-10 shadow-2xl border border-brand-700/40">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-extrabold uppercase">
              Current Level: B1 Intermediate
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {currentUnit?.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              {currentUnit?.description}
            </p>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href={`/units/${currentUnit?.id}`}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-500 hover:from-brand-400 hover:to-cyan-400 text-white font-extrabold text-sm shadow-lg shadow-brand-500/30 transition-transform active:scale-95 flex items-center gap-2"
              >
                <PlayCircle className="w-5 h-5" />
                <span>Continue Learning →</span>
              </Link>
            </div>
          </div>

          {/* Unit Progress Circular Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 text-center space-y-3">
            <span className="text-xs uppercase font-extrabold text-cyan-300 tracking-wider">Unit Completion</span>
            <div className="text-4xl font-black text-white">{unitProgress}%</div>
            <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-400 rounded-full transition-all duration-500" style={{ width: `${unitProgress}%` }} />
            </div>
            <span className="text-xs text-slate-300 block font-medium">Keep completing exercises!</span>
          </div>
        </div>
      </div>

      {/* Skills Matrix Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Skill Progress Matrix
          </h2>
        </div>
        <SkillProgressMatrix skillProgress={progress.skillProgress} />
      </div>

      {/* Grid: Unit Lessons List & Unit Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Unit Lessons Navigator */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-500" />
            Unit Lessons & Tasks
          </h2>

          <div className="space-y-3">
            {lessons.map((lesson) => {
              const exercises = store.getExercisesByLesson(lesson.id);
              const completedInLesson = exercises.filter((e) => progress.completedExerciseIds.includes(e.id)).length;

              return (
                <div
                  key={lesson.id}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase">
                        {lesson.type}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {lesson.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500">
                      {exercises.length} Exercises • {completedInLesson} Completed
                    </p>
                  </div>

                  <Link
                    href={`/lessons/${lesson.id}`}
                    className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm shadow-md shadow-brand-500/20 transition-all flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <span>Start Lesson</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}

            {/* Unit Test Launcher */}
            <div className="glass-panel p-6 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-xs font-extrabold uppercase">
                    Diagnostic Test
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Unit 1 Comprehensive Test
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  Assess your Grammar, Vocabulary, Reading & Listening score.
                </p>
              </div>

              <Link
                href="/tests/test-unit-1"
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 shrink-0"
              >
                <Award className="w-4 h-4" />
                <span>Take Unit Test</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sidebar: Unit Checklist */}
        <div className="space-y-4">
          <UnitChecklist unitId={currentUnit.id} />
        </div>
      </div>
    </div>
  );
}
