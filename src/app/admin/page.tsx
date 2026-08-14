'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Plus, FileText, Upload, CheckCircle2, Eye, Sparkles, BookOpen, Layers, Edit3, Trash2 } from 'lucide-react';
import { getAppStore } from '@/lib/store';

export default function AdminCMSPage() {
  const store = getAppStore();
  const levels = store.getLevels();
  const units = store.getUnitsByLevel('level-b1');
  const exercises = store.getExercisesByUnit('unit-b1-1');

  const [activeTab, setActiveTab] = useState<'CONTENT' | 'IMPORT' | 'EXERCISES'>('CONTENT');

  // Import simulation state
  const [importStep, setImportStep] = useState<'IDLE' | 'EXTRACTING' | 'DRAFT_REVIEW' | 'PUBLISHED'>('IDLE');
  const [selectedFileName, setSelectedFileName] = useState('');

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFileName(file.name);
      setImportStep('EXTRACTING');
      setTimeout(() => {
        setImportStep('DRAFT_REVIEW');
      }, 1500);
    }
  };

  const handlePublishDraft = () => {
    setImportStep('PUBLISHED');
  };

  return (
    <div className="space-y-8 py-4 animate-fadeIn">
      {/* Header */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xl border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs uppercase font-extrabold text-amber-400 tracking-widest">Administrator Portal</span>
            <h1 className="text-2xl font-extrabold">Navigate Content Management CMS</h1>
          </div>
        </div>

        {/* Tab selector */}
        <div className="flex gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setActiveTab('CONTENT')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
              activeTab === 'CONTENT' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Curriculum Structure
          </button>
          <button
            onClick={() => setActiveTab('IMPORT')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1.5 ${
              activeTab === 'IMPORT' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="w-3.5 h-3.5" /> Content Import Pipeline
          </button>
        </div>
      </div>

      {/* CURRICULUM STRUCTURE TAB */}
      {activeTab === 'CONTENT' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-500" /> Levels & Units Directory
            </h2>
            <button className="px-4 py-2 rounded-xl bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Add New Level
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {levels.map((lvl) => (
              <div key={lvl.id} className="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{lvl.icon}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 font-extrabold text-xs">
                    {lvl.code}
                  </span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{lvl.title}</h3>
                <p className="text-xs text-slate-500">{lvl.description}</p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-400 border-t border-slate-200 dark:border-slate-800">
                  <span>{lvl.unitCount} Units</span>
                  <span className="text-brand-500 hover:underline cursor-pointer">Manage Units →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTENT IMPORT PIPELINE TAB */}
      {activeTab === 'IMPORT' && (
        <div className="space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-xl">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-500">Scalable Material Digitization</span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Content Import Workflow</h2>
              <p className="text-xs text-slate-500">
                Upload Navigate textbook PDFs, scan images, audio tracks, or videos. The OCR/AI extracts content into a <strong>Draft state</strong> for admin review before publishing.
              </p>
            </div>

            {/* Workflow steps diagram */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-bold">
              <div className={`p-3 rounded-xl border ${importStep === 'IDLE' ? 'bg-brand-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                1. Upload Material
              </div>
              <div className={`p-3 rounded-xl border ${importStep === 'EXTRACTING' ? 'bg-amber-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                2. OCR/AI Extract
              </div>
              <div className={`p-3 rounded-xl border ${importStep === 'DRAFT_REVIEW' ? 'bg-cyan-500 text-white font-black' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                3. Draft Content
              </div>
              <div className="p-3 rounded-xl border bg-slate-100 dark:bg-slate-800 text-slate-500">
                4. Admin Review
              </div>
              <div className={`p-3 rounded-xl border ${importStep === 'PUBLISHED' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                5. Approve & Publish
              </div>
            </div>

            {/* Upload box */}
            {importStep === 'IDLE' && (
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center space-y-4 hover:border-brand-400 transition-colors">
                <Upload className="w-12 h-12 text-slate-400 mx-auto" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Upload Navigate Book Material</h4>
                  <p className="text-xs text-slate-400">PDF, JPG, PNG, MP3, or MP4 files accepted</p>
                </div>
                <label className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm cursor-pointer shadow-md">
                  <span>Browse Files</span>
                  <input type="file" onChange={handleSimulateUpload} className="hidden" />
                </label>
              </div>
            )}

            {/* Extracting state */}
            {importStep === 'EXTRACTING' && (
              <div className="p-10 text-center space-y-3 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200">
                <Sparkles className="w-10 h-10 text-amber-500 animate-spin mx-auto" />
                <h4 className="font-bold text-amber-800 dark:text-amber-200">Processing {selectedFileName}...</h4>
                <p className="text-xs text-amber-700">AI & OCR engine extracting exercises, vocabulary, and transcripts into draft schema...</p>
              </div>
            )}

            {/* Draft Review state */}
            {importStep === 'DRAFT_REVIEW' && (
              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 text-xs text-cyan-800 dark:text-cyan-200 font-medium">
                  ✅ <strong>Content Extracted to Draft!</strong> Review the exercises extracted from <strong>{selectedFileName}</strong> before publishing live to learners.
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Extracted Draft Exercises ({exercises.length}):</h4>
                  {exercises.slice(0, 3).map((ex) => (
                    <div key={ex.id} className="p-4 rounded-xl border bg-white dark:bg-slate-900 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-brand-500">[{ex.exerciseNumber}] {ex.type}</span>
                        <p className="text-slate-700 dark:text-slate-300 font-medium mt-0.5">{ex.instruction}</p>
                      </div>
                      <span className="px-2 py-1 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold">Draft</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handlePublishDraft}
                    className="flex-1 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" /> Approve & Publish Live
                  </button>
                </div>
              </div>
            )}

            {/* Published State */}
            {importStep === 'PUBLISHED' && (
              <div className="p-8 text-center space-y-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">Content Published Successfully!</h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 max-w-md mx-auto">
                  The imported Navigate exercises have passed admin verification and are now available for students across the platform.
                </p>
                <button
                  onClick={() => setImportStep('IDLE')}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs"
                >
                  Import Another File
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
