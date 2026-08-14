'use client';

import React, { useState } from 'react';
import { Exercise } from '@/types/database';
import { MultipleChoiceExercise } from './types/MultipleChoice';
import { FillBlanksExercise } from './types/FillBlanks';
import { TrueFalseExercise } from './types/TrueFalse';
import { MatchingExercise } from './types/Matching';
import { SentenceOrderingExercise } from './types/SentenceOrdering';
import { ListeningExercise } from './types/Listening';
import { DictationExercise } from './types/Dictation';
import { ReadingExercise } from './types/Reading';
import { SpeakingPracticeView } from '../speaking/SpeakingPracticeView';
import { WritingExercise } from './types/Writing';
import { BookOpen, CheckCircle2, ChevronRight, HelpCircle, Sparkles } from 'lucide-react';
import { getAppStore } from '@/lib/store';
import confetti from 'canvas-confetti';

interface Props {
  exercise: Exercise;
  onNextExercise?: () => void;
  isLastExercise?: boolean;
}

export const ExerciseEngine: React.FC<Props> = ({ exercise, onNextExercise, isLastExercise }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const store = getAppStore();

  const handleComplete = (isCorrect: boolean) => {
    setIsCompleted(true);
    store.completeExercise(exercise.id);

    if (isCorrect) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
        });
      } catch (e) {}
    }
  };

  const renderExerciseContent = () => {
    switch (exercise.type) {
      case 'MULTIPLE_CHOICE':
        return <MultipleChoiceExercise exercise={exercise} onComplete={handleComplete} />;
      case 'FILL_BLANKS':
      case 'DRAG_DROP':
        return <FillBlanksExercise exercise={exercise} onComplete={handleComplete} />;
      case 'TRUE_FALSE':
        return <TrueFalseExercise exercise={exercise} onComplete={handleComplete} />;
      case 'MATCHING':
        return <MatchingExercise exercise={exercise} onComplete={handleComplete} />;
      case 'SENTENCE_ORDERING':
        return <SentenceOrderingExercise exercise={exercise} onComplete={handleComplete} />;
      case 'LISTENING':
        return <ListeningExercise exercise={exercise} onComplete={handleComplete} />;
      case 'DICTATION':
        return <DictationExercise exercise={exercise} onComplete={handleComplete} />;
      case 'READING':
        return <ReadingExercise exercise={exercise} onComplete={handleComplete} />;
      case 'SPEAKING':
        return <SpeakingPracticeView exercise={exercise} onComplete={handleComplete} />;
      case 'WRITING':
        return <WritingExercise exercise={exercise} onComplete={handleComplete} />;
      default:
        return <MultipleChoiceExercise exercise={exercise} onComplete={handleComplete} />;
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-brand-500 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-brand-500/20">
            {exercise.exerciseNumber}
          </span>
          <div>
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-600 dark:text-brand-400">
              {exercise.type.replace('_', ' ')}
            </span>
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">
              {exercise.instruction}
            </h2>
          </div>
        </div>

        {isCompleted && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Completed
          </span>
        )}
      </div>

      {/* Dynamic Exercise Component Render */}
      <div className="py-2">
        {renderExerciseContent()}
      </div>

      {/* Footer Navigation Bar */}
      {isCompleted && onNextExercise && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end animate-fadeIn">
          <button
            onClick={onNextExercise}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 text-base"
          >
            <span>{isLastExercise ? 'Finish Lesson' : 'Next Exercise'}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
