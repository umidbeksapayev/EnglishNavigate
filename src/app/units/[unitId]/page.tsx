'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, BookOpen, PlayCircle, Trophy, CheckCircle2, Award, Tv } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { UnitChecklist } from '@/components/progress/UnitChecklist';
import { VideoPlayer } from '@/components/video/VideoPlayer';

export default function UnitPage() {
  const params = useParams();
  const unitId = params.unitId as string;
  const store = getAppStore();
  const unit = store.getUnitById(unitId) || store.getUnitsByLevel('level-b1')[0];
  const lessons = store.getLessonsByUnit(unit.id);
  const video = store.getVideoByUnit(unit.id);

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
      <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl border border-slate-800">
        <span className="text-xs uppercase font-extrabold text-cyan-400 tracking-widest">
          Navigate Unit {unit.unitNumber}
        </span>
        <h1 className="text-3xl font-extrabold">{unit.title}</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">{unit.summary}</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Lessons in this Unit</h2>
          <div className="space-y-3">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{lesson.title}</h3>
                  <span className="text-xs text-slate-500">Interactive Navigate Lesson</span>
                </div>
                <Link
                  href={`/lessons/${lesson.id}`}
                  className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-sm"
                >
                  Start →
                </Link>
              </div>
            ))}
          </div>

          {/* Unit Video Section */}
          {video && (
            <div className="space-y-4 pt-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Tv className="w-5 h-5 text-violet-500" /> Unit Documentary Video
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
