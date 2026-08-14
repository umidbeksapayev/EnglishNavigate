'use client';

import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Bot, Sparkles, X, MessageSquareText } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  promptText: string;
  topic: string;
}

export const ChatGptPromptModal: React.FC<Props> = ({ isOpen, onClose, promptText, topic }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenChatGPT = () => {
    navigator.clipboard.writeText(promptText);
    window.open('https://chat.openai.com', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-brand-600 to-cyan-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">ChatGPT Speaking Practice Prompt</h3>
              <p className="text-xs text-cyan-100 font-medium">Topic: {topic}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            💡 <strong>Qanday ishlaydi?</strong> Ushbu promptni ChatGPT-ga joylang yoki Voice Mode-da ChatGPT bilan gaplashish uchun <strong>ChatGPT-da Boshlash</strong> tugmasini bosing!
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase font-bold text-slate-400 tracking-wider">
              ChatGPT uchun tayyor System Prompt:
            </label>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line select-all">
              {promptText}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Prompt Nusxalandi!' : 'Promptni Nusxalash'}
          </button>

          <button
            onClick={handleOpenChatGPT}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            ChatGPT-da Boshlash
          </button>
        </div>
      </div>
    </div>
  );
};
