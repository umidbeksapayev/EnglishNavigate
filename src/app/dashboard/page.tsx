'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, Trophy, ArrowRight, PlayCircle, CheckCircle2, Award, Sparkles, BookCheck, ShieldCheck, Headphones, Video, PenTool, MessageSquare, Layers } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { SkillProgressMatrix } from '@/components/progress/SkillProgressMatrix';
import { UnitChecklist } from '@/components/progress/UnitChecklist';

export default function StudentDashboard() {
  const store = getAppStore();
  const progress = store.getProgress();
  const levels = store.getLevels();
  const currentLevel = store.getLevelById(progress.currentLevelId) || levels[1];
  const currentUnit = store.getUnitById(progress.currentUnitId) || store.getUnitsByLevel(currentLevel.id)[0];
  const unitProgress = currentUnit ? store.getOverallUnitProgress(currentUnit.id) : 0;
  const lessons = store.getLessonsByUnit(currentUnit.id);

  const lessonIcons: Record<string, any> = {
    '1': BookOpen,
    '2': Headphones,
    '3': Sparkles,
    '4': MessageSquare,
    '5': Video,
  };

  return (
    <div className="space-y-10 py-4 animate-fadeIn">
      {/* CEFR Level Bar Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider flex items-center gap-1 shrink-0 mr-1">
          <Layers className="w-3.5 h-3.5" /> Levels:
        </span>
        {levels.map((lvl) => {
          const isActive = lvl.id === currentLevel.id;
          return (
            <button
              key={lvl.id}
              onClick={() => {
                store.setCurrentNavigation(lvl.id, 'unit-preint-1', 'lesson-1-1');
                window.location.reload();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/25 ring-2 ring-brand-500/30'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-300'
              }`}
            >
              <span>{lvl.icon}</span>
              <span>{lvl.code} {lvl.title.split(' ')[0]}</span>
              {lvl.id === 'level-a2' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Top Welcome & Continue Learning Hero Card */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-brand-950 to-slate-900 text-white p-8 sm:p-10 shadow-2xl border border-brand-800/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-black uppercase tracking-wider">
              📘 Navigate Coursebook B1 (Pre-Intermediate)
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              {currentUnit?.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              {currentUnit?.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={`/lessons/${lessons[0]?.id || 'lesson-1-1'}`}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-500 hover:from-brand-400 hover:to-cyan-400 text-white font-extrabold text-sm shadow-lg shadow-brand-500/30 transition-transform active:scale-95 flex items-center gap-2"
              >
                <PlayCircle className="w-5 h-5" />
                <span>Start Lesson 1.1 →</span>
              </Link>

              <Link
                href="/vocabulary"
                className="px-5 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition-all flex items-center gap-2"
              >
                <BookCheck className="w-4 h-4 text-purple-400" />
                <span>Unit 1 Flashcards</span>
              </Link>
            </div>
          </div>

          {/* Unit Progress Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15 text-center space-y-3 shadow-xl">
            <span className="text-xs uppercase font-extrabold text-cyan-300 tracking-wider">Unit 1 Mastery</span>
            <div className="text-5xl font-black text-white">{unitProgress}%</div>
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full transition-all duration-500" style={{ width: `${unitProgress}%` }} />
            </div>
            <span className="text-xs text-slate-300 block font-medium">Complete lessons & tests to reach 100%!</span>
          </div>
        </div>
      </div>

      {/* Skills Matrix Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Skill Progress Matrix (Unit 1)
          </h2>
        </div>
        <SkillProgressMatrix skillProgress={progress.skillProgress} />
      </div>

      {/* Grid: Unit Lessons List & Unit Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Unit Lessons Navigator */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-500" />
              Navigate Unit 1 Lessons
            </h2>
            <span className="text-xs font-bold text-slate-400">1:1 Coursebook Content</span>
          </div>

          <div className="space-y-3">
            {lessons.map((lesson) => {
              const exercises = store.getExercisesByLesson(lesson.id);
              const completedInLesson = exercises.filter((e) => progress.completedExerciseIds.includes(e.id)).length;
              const isAllDone = exercises.length > 0 && completedInLesson === exercises.length;
              const Icon = lessonIcons[String(lesson.lessonNumber)] || BookOpen;

              return (
                <div
                  key={lesson.id}
                  className={`glass-panel p-6 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isAllDone ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/20 dark:bg-emerald-950/10' : 'border-slate-200/80 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase">
                          {lesson.type}
                        </span>
                        {isAllDone && (
                          <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Completed
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {exercises.length} Exercises ({completedInLesson} completed) • Includes Audio Tracks & Interactive Tasks
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/lessons/${lesson.id}`}
                    className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm shadow-md shadow-brand-500/20 transition-all flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <span>{completedInLesson > 0 ? 'Continue' : 'Start'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}

            {/* Unit Test Launcher Card */}
            <div className="glass-panel p-6 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-xs font-extrabold uppercase">
                      Unit 1 Diagnostic Exam
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Unit 1 Comprehensive Test (Time, Murakami, Weather, Opinions)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Assess your mastery of question forms, frequency adverbs, nouns/verbs, and opinion phrases.
                  </p>
                </div>
              </div>

              <Link
                href="/tests/test-unit-1"
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 shrink-0"
              >
                <Award className="w-4 h-4" />
                <span>Take Test</span>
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
