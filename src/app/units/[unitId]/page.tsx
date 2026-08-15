'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, BookOpen, PlayCircle, Trophy, CheckCircle2, Award, Tv, Headphones, Sparkles, MessageSquare, Video, ArrowRight } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { UnitChecklist } from '@/components/progress/UnitChecklist';
import { VideoPlayer } from '@/components/video/VideoPlayer';

export default function UnitPage() {
  const params = useParams();
  const unitId = params.unitId as string;
  const store = getAppStore();
  const unit = store.getUnitById(unitId) || store.getUnitsByLevel('level-a2')[0];
  const lessons = store.getLessonsByUnit(unit.id);
  const video = store.getVideoByUnit(unit.id);
  const progress = store.getProgress();

  const lessonIcons: Record<string, any> = {
    '1': BookOpen,
    '2': Headphones,
    '3': Sparkles,
    '4': MessageSquare,
    '5': Video,
  };

  return (
    <div className="space-y-8 py-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>

      {/* Unit Overview Header */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-950 via-brand-950 to-slate-900 text-white space-y-4 shadow-2xl border border-brand-800/40">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-black uppercase tracking-wider">
          Oxford Navigate B1 Pre-Intermediate
        </div>
        <h1 className="text-3xl sm:text-4xl font-black">{unit.title}</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">{unit.summary}</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-500" /> Lessons in this Unit
            </h2>
            <span className="text-xs font-bold text-slate-400">1:1 Coursebook Structure</span>
          </div>

          <div className="space-y-3">
            {lessons.map((lesson) => {
              const exercises = store.getExercisesByLesson(lesson.id);
              const completedInLesson = exercises.filter((e) => progress.completedExerciseIds.includes(e.id)).length;
              const Icon = lessonIcons[String(lesson.lessonNumber)] || BookOpen;

              return (
                <div key={lesson.id} className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
                        {lesson.type}
                      </span>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white mt-0.5">{lesson.title}</h3>
                      <span className="text-xs text-slate-500">{exercises.length} Interactive Exercises</span>
                    </div>
                  </div>

                  <Link
                    href={`/lessons/${lesson.id}`}
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <span>{completedInLesson > 0 ? 'Continue' : 'Start'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Unit Video Section */}
          {video && (
            <div className="space-y-4 pt-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Tv className="w-5 h-5 text-violet-500" /> Unit 1 Documentary Video (Pucón, Chile)
              </h2>
              <VideoPlayer video={video} />
            </div>
          )}
        </div>

        <div>
          <UnitChecklist unitId={unit.id} />
        </div>
      </div>
    </div>
  );
}
