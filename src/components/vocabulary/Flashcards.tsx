'use client';

import React, { useState } from 'react';
import { Volume2, RotateCw, CheckCircle2, XCircle, Sparkles, ChevronLeft, ChevronRight, BookOpen, Repeat } from 'lucide-react';
import { VocabularyItem } from '@/types/database';

interface Props {
  items: VocabularyItem[];
}

export const Flashcards: React.FC<Props> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mode, setMode] = useState<'FLASHCARD' | 'SPELLING'>('FLASHCARD');
  const [spellingInput, setSpellingInput] = useState('');
  const [spellingResult, setSpellingResult] = useState<boolean | null>(null);

  if (!items || items.length === 0) {
    return <div className="p-8 text-center text-slate-500">No vocabulary items found for this unit.</div>;
  }

  const currentItem = items[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setSpellingInput('');
    setSpellingResult(null);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setSpellingInput('');
    setSpellingResult(null);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const playAudio = () => {
    if (currentItem.audioUrl) {
      const audio = new Audio(currentItem.audioUrl);
      audio.play().catch(() => {});
    } else {
      // Browser SpeechSynthesis fallback
      const utterance = new SpeechSynthesisUtterance(currentItem.word);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const checkSpelling = () => {
    const isRight = spellingInput.trim().toLowerCase() === currentItem.word.toLowerCase();
    setSpellingResult(isRight);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Mode Selector Tabs */}
      <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setMode('FLASHCARD')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
            mode === 'FLASHCARD' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Repeat className="w-4 h-4" /> Flashcard Flip
        </button>
        <button
          onClick={() => setMode('SPELLING')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
            mode === 'SPELLING' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-purple-500" /> Spelling Practice
        </button>
      </div>

      {/* Progress counter */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
        <span>Word {currentIndex + 1} of {items.length}</span>
        <span>Unit Vocabulary</span>
      </div>

      {/* FLASHCARD MODE */}
      {mode === 'FLASHCARD' && (
        <div className="space-y-6">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[320px] rounded-3xl cursor-pointer perspective-1000 transition-all duration-300 transform active:scale-[0.99]"
          >
            <div className={`w-full h-full min-h-[320px] p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden`}>
              
              {/* Audio button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playAudio();
                }}
                className="absolute top-4 right-4 p-3 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 hover:scale-110 transition-transform shadow-sm"
                title="Listen Pronunciation"
              >
                <Volume2 className="w-6 h-6" />
              </button>

              {!isFlipped ? (
                /* Front Side (English) */
                <div className="space-y-3 animate-fadeIn">
                  {currentItem.imageUrl && (
                    <img src={currentItem.imageUrl} alt={currentItem.word} className="w-24 h-24 rounded-2xl object-cover mx-auto border shadow-sm mb-2" />
                  )}
                  <span className="text-xs uppercase tracking-widest font-extrabold text-brand-500 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950">
                    {currentItem.partOfSpeech}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {currentItem.word}
                  </h2>
                  <p className="text-sm font-mono text-slate-400">{currentItem.phonetic}</p>
                  <p className="text-xs text-slate-400 italic pt-4">Click card to reveal translation</p>
                </div>
              ) : (
                /* Back Side (Uzbek Translation) */
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-emerald-500 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950">
                    O'zbekcha Tarjima
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {currentItem.translation}
                  </h3>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300 italic border border-slate-200 dark:border-slate-700 max-w-md">
                    "{currentItem.exampleSentence}"
                  </div>
                  <p className="text-xs text-slate-400 italic pt-2">Click card to flip back</p>
                </div>
              )}
            </div>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-5 py-3 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-extrabold hover:bg-brand-100 transition-all flex items-center gap-2"
            >
              <RotateCw className="w-4 h-4" /> Flip
            </button>

            <button
              onClick={handleNext}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center gap-2"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* SPELLING MODE */}
      {mode === 'SPELLING' && (
        <div className="p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest font-extrabold text-purple-500">Translation Prompt</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{currentItem.translation}</h3>
            <button
              onClick={playAudio}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200"
            >
              <Volume2 className="w-4 h-4 text-purple-500" /> Listen Audio Hint
            </button>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={spellingInput}
              onChange={(e) => setSpellingInput(e.target.value)}
              placeholder="Type English word..."
              className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-center text-lg outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button
              onClick={checkSpelling}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> Check Spelling
            </button>
          </div>

          {spellingResult !== null && (
            <div className={`p-4 rounded-xl border ${spellingResult ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
              <div className="flex items-center gap-2 font-bold">
                {spellingResult ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
                {spellingResult ? 'Correct Spelling!' : `Incorrect. Correct word: "${currentItem.word}"`}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-sm hover:bg-slate-700 transition-all flex items-center gap-1.5"
            >
              Next Word <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
