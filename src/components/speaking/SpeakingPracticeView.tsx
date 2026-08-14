'use client';

import React, { useState, useRef } from 'react';
import { Mic, Square, Play, Pause, Bot, Sparkles, CheckCircle2, ZoomIn, ZoomOut, MessageSquareText, ShieldCheck, Volume2 } from 'lucide-react';
import { Exercise } from '@/types/database';
import { ChatGptPromptModal } from './ChatGptPromptModal';

interface Props {
  exercise: Exercise;
  onComplete: (isCorrect: boolean) => void;
}

export const SpeakingPracticeView: React.FC<Props> = ({ exercise, onComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [isPlayingRecorded, setIsPlayingRecorded] = useState(false);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordedAudioRef = useRef<HTMLAudioElement | null>(null);

  const prompt = exercise.speakingPrompt || {
    topic: 'Navigate Speaking Practice',
    questions: ['Look at the picture and describe what you see.'],
    targetVocabulary: ['trend', 'lifestyle', 'habit'],
    suggestedGrammar: 'Present Continuous for current actions',
    aiRole: 'AI Teacher',
    systemPromptTemplate: `You are an AI teacher practicing speaking with a B1 student on ${exercise.instruction}.`,
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      alert('Microphone access is required for self-recording speaking practice.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop mic tracks
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
    }
  };

  const togglePlayRecorded = () => {
    if (!recordedAudioRef.current) return;
    if (isPlayingRecorded) {
      recordedAudioRef.current.pause();
    } else {
      recordedAudioRef.current.play();
    }
    setIsPlayingRecorded(!isPlayingRecorded);
  };

  const handleCompleteSpeaking = () => {
    setSubmitted(true);
    onComplete(true);
  };

  return (
    <div className="space-y-6">
      {/* Textbook Image Visual Support */}
      {exercise.imageUrl && (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 group">
          <img
            src={exercise.imageUrl}
            alt="Navigate Speaking Exercise Visual"
            className={`w-full object-cover transition-all duration-300 ${
              isImageZoomed ? 'max-h-[600px] object-contain' : 'max-h-80'
            }`}
          />
          <button
            onClick={() => setIsImageZoomed(!isImageZoomed)}
            className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            {isImageZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            {isImageZoomed ? 'Reset View' : 'Zoom Image'}
          </button>
        </div>
      )}

      {/* Topic & Questions */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/80 dark:to-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-600 dark:text-brand-400">
            Topic: {prompt.topic}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-bold">
            Role: {prompt.aiRole}
          </span>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Speaking Questions:</h4>
          <ul className="space-y-2">
            {prompt.questions.map((q, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-semibold">
                <span className="w-5 h-5 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Target Vocabulary */}
        {prompt.targetVocabulary && prompt.targetVocabulary.length > 0 && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Target Vocabulary to Use:</span>
            <div className="flex flex-wrap gap-1.5">
              {prompt.targetVocabulary.map((word, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
                >
                  #{word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* ChatGPT Launch Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white space-y-3 shadow-lg shadow-emerald-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base">ChatGPT-da Mashq Qilish</h4>
              <p className="text-xs text-emerald-100">Tayyor prompt bilan Voice / Chat rejimida gaplashish</p>
            </div>
          </div>

          <button
            onClick={() => setIsPromptModalOpen(true)}
            className="w-full py-3 rounded-xl bg-white text-emerald-800 font-extrabold hover:bg-emerald-50 transition-all flex items-center justify-center gap-2 text-sm shadow-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            Promptni Ochish & ChatGPT-ga O'tish
          </button>
        </div>

        {/* Self Recorder Card */}
        <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base">Self-Recording Practice</h4>
              <p className="text-xs text-slate-400">Record your speech and self-evaluate</p>
            </div>
          </div>

          {!isRecording ? (
            <button
              onClick={startRecording}
              className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-extrabold transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Mic className="w-4 h-4" />
              Start Recording
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-extrabold animate-pulse transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Square className="w-4 h-4 fill-white" />
              Stop Recording
            </button>
          )}
        </div>
      </div>

      {/* Recorded Audio Playback Player */}
      {recordedAudioUrl && (
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <audio
            ref={recordedAudioRef}
            src={recordedAudioUrl}
            onEnded={() => setIsPlayingRecorded(false)}
          />
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlayRecorded}
              className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center"
            >
              {isPlayingRecorded ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Recorded Audio Attempt</span>
              <span className="text-xs text-slate-500">Ready for self-review</span>
            </div>
          </div>

          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Recorded
          </span>
        </div>
      )}

      {/* Complete Speaking Task Button */}
      {!submitted ? (
        <button
          onClick={handleCompleteSpeaking}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-500 hover:to-cyan-500 text-white font-bold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          Mark Speaking Exercise Completed
        </button>
      ) : (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Speaking exercise marked as completed! Keep up the practice on ChatGPT!
        </div>
      )}

      {/* ChatGPT Prompt Modal */}
      <ChatGptPromptModal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
        promptText={prompt.systemPromptTemplate}
        topic={prompt.topic}
      />
    </div>
  );
};
