'use client';

import React, { useState, useRef } from 'react';
import { Volume2, Play, Pause, CheckCircle2, XCircle, Sparkles, RefreshCw } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const DictationExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const targetText = exercise.content.targetText || exercise.answer || '';
  
  const cleanStr = (s: string) => s.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").trim();
  const isCorrect = cleanStr(inputVal) === cleanStr(targetText);

  const playAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play();
    setIsPlaying(true);
  };

  const handleSubmit = () => {
    if (!inputVal.trim()) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      <audio
        ref={audioRef}
        src={exercise.audioUrl || 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3'}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Dictation Listen Button */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-cyan-500 text-white flex flex-col items-center justify-center gap-4 shadow-xl">
        <button
          onClick={playAudio}
          className="w-20 h-20 rounded-full bg-white text-brand-600 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause className="w-10 h-10 animate-pulse" /> : <Volume2 className="w-10 h-10" />}
        </button>
        <span className="text-sm font-semibold tracking-wide">
          {isPlaying ? 'Playing dictation audio...' : 'Click to listen to sentence'}
        </span>
      </div>

      {/* Input box */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Type what you hear:
        </label>
        <textarea
          rows={3}
          disabled={submitted}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Listen carefully and write the sentence..."
          className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      {!submitted ? (
        <button
          disabled={!inputVal.trim()}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Check Dictation
        </button>
      ) : (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
          <div className="flex items-center gap-2 font-bold mb-1">
            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
            {isCorrect ? 'Exact dictation match!' : 'Dictation mismatch'}
          </div>
          <div className="text-sm space-y-1">
            <p><strong>Your submission:</strong> "{inputVal}"</p>
            <p><strong>Correct sentence:</strong> "{targetText}"</p>
          </div>
        </div>
      )}
    </div>
  );
};
