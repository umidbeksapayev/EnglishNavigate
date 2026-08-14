'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, RotateCcw, RotateCw, Volume2, FileText, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Exercise } from '@/types/database';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const ListeningExercise: React.FC<Props> = ({ exercise, onComplete }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { question, options } = exercise.content;
  const isCorrect = selectedOption === exercise.answer;

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  };

  const skipSeconds = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + seconds));
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const mins = Math.floor(secs / 60);
    const remainderSecs = Math.floor(secs % 60);
    return `${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    onComplete(isCorrect);
  };

  return (
    <div className="space-y-6">
      {/* HTML5 Audio Player Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl space-y-4">
        <audio
          ref={audioRef}
          src={exercise.audioUrl || 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3'}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
        />

        {/* Audio Wave / Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400">
              <Volume2 className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-brand-400 font-bold">Audio Track</span>
              <h4 className="text-sm font-semibold text-slate-200">Navigate Listening Task</h4>
            </div>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
            {[0.75, 1, 1.25, 1.5].map((speed) => (
              <button
                key={speed}
                onClick={() => changeSpeed(speed)}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
                  playbackSpeed === speed ? 'bg-brand-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full accent-brand-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
          <div className="flex justify-between text-xs text-slate-400 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => skipSeconds(-5)}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-300 transition-colors"
              title="-5 seconds"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-brand-500 hover:bg-brand-400 text-white flex items-center justify-center shadow-lg shadow-brand-500/30 transition-transform active:scale-95"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>

            <button
              onClick={() => skipSeconds(5)}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-300 transition-colors"
              title="+5 seconds"
            >
              <RotateCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Transcript Drawer */}
        {showTranscript && exercise.transcript && (
          <div className="mt-4 p-4 rounded-xl bg-slate-800/90 border border-slate-700 text-sm text-slate-300 leading-relaxed font-sans animate-fadeIn">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">Audio Transcript</span>
            <p className="whitespace-pre-line">{exercise.transcript}</p>
          </div>
        )}
      </div>

      {/* Comprehension Question */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
          {question}
        </h3>

        <div className="space-y-2">
          {options.map((option: string, idx: number) => {
            let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-400";

            if (submitted) {
              if (option === exercise.answer) {
                btnStyle = "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold";
              } else if (option === selectedOption && !isCorrect) {
                btnStyle = "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300";
              }
            } else if (selectedOption === option) {
              btnStyle = "bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-700 dark:text-brand-300 font-semibold";
            }

            return (
              <button
                key={idx}
                disabled={submitted}
                onClick={() => setSelectedOption(option)}
                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${btnStyle}`}
              >
                <span>{option}</span>
                {submitted && option === exercise.answer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {submitted && option === selectedOption && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <button
            disabled={!selectedOption}
            onClick={handleSubmit}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Check Answer
          </button>
        ) : (
          <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'}`}>
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
              {isCorrect ? 'Great listening comprehension!' : `Incorrect option selected.`}
            </div>
            {exercise.explanation && (
              <p className="text-sm mt-1 opacity-90">{exercise.explanation}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
