'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import { ExerciseEngine } from '@/components/exercise/ExerciseEngine';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.lessonId as string;

  const store = getAppStore();
  const exercises = store.getExercisesByLesson(lessonId);
  const [currentIdx, setCurrentIdx] = useState(0);

  if (!exercises || exercises.length === 0) {
    return (
      <div className="p-12 text-center space-y-4">
        <h2 className="text-xl font-bold">No exercises found for this lesson.</h2>
        <Link href="/dashboard" className="text-brand-500 font-bold underline">Return to Dashboard</Link>
      </div>
    );
  }

  const currentExercise = exercises[currentIdx];
  const isLast = currentIdx === exercises.length - 1;

  const handleNext = () => {
    if (isLast) {
      router.push('/dashboard');
    } else {
      setCurrentIdx((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">
      {/* Lesson Header Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Exercise {currentIdx + 1} of {exercises.length}
          </span>
        </div>
      </div>

      {/* Stepper Progress Bar */}
      <div className="flex gap-1.5">
        {exercises.map((ex, idx) => (
          <div
            key={ex.id}
            onClick={() => setCurrentIdx(idx)}
            className={`h-2 flex-1 rounded-full cursor-pointer transition-all ${
              idx === currentIdx
                ? 'bg-brand-500'
                : idx < currentIdx
                ? 'bg-emerald-500'
                : 'bg-slate-200 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* Universal Exercise Engine Component */}
      <ExerciseEngine
        exercise={currentExercise}
        onNextExercise={handleNext}
        isLastExercise={isLast}
      />
    </div>
  );
}
