'use client';

import React from 'react';
import { useAccessibility } from '@/context/AccessibilityContext';
import {
  X,
  RotateCcw,
  Type,
  Sun,
  Eye,
  Minimize2,
  BookOpen,
  Sparkles,
  Check,
} from 'lucide-react';

export function AccessibilityToolbar() {
  const {
    settings,
    setTextScale,
    setContrast,
    setFontSpacing,
    setReducedMotion,
    setDyslexicFont,
    setReadingLine,
    resetAll,
    isToolbarOpen,
    setIsToolbarOpen,
  } = useAccessibility();

  if (!isToolbarOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessibility-toolbar-title"
      className="fixed inset-0 z-[9990] flex items-center justify-end bg-black/50 backdrop-blur-xs transition-opacity p-4 sm:p-6"
      onClick={() => setIsToolbarOpen(false)}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl border border-slate-200 text-[#172033] transition-transform"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="accessibility-toolbar-title" className="text-lg font-black text-[#172033]">
                Pengaturan Aksesibilitas
              </h2>
              <p className="text-xs text-slate-500">Sesuaikan kenyamanan tampilan ramah disabilitas</p>
            </div>
          </div>
          <button
            onClick={() => setIsToolbarOpen(false)}
            aria-label="Tutup Pengaturan Aksesibilitas"
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-6">
          {/* 1. Ukuran Teks */}
          <div>
            <label className="flex items-center text-xs font-bold text-[#172033] uppercase tracking-wider mb-2.5">
              <Type className="w-4 h-4 mr-1.5 text-[#0F766E]" />
              Ukuran Teks
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTextScale('normal')}
                className={`py-2.5 px-3 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.textScale === 'normal'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E] ring-2 ring-[#0F766E]/30'
                    : 'border-slate-200 bg-[#FFFFFF] hover:bg-[#F8FAF7] text-[#172033]'
                }`}
              >
                Normal (100%)
              </button>
              <button
                type="button"
                onClick={() => setTextScale('large')}
                className={`py-2.5 px-3 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.textScale === 'large'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E] ring-2 ring-[#0F766E]/30'
                    : 'border-slate-200 bg-[#FFFFFF] hover:bg-[#F8FAF7] text-[#172033]'
                }`}
              >
                Besar (115%)
              </button>
              <button
                type="button"
                onClick={() => setTextScale('xlarge')}
                className={`py-2.5 px-3 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.textScale === 'xlarge'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E] ring-2 ring-[#0F766E]/30'
                    : 'border-slate-200 bg-[#FFFFFF] hover:bg-[#F8FAF7] text-[#172033]'
                }`}
              >
                Ekstra (130%)
              </button>
            </div>
          </div>

          {/* 2. Kontras Warna */}
          <div>
            <label className="flex items-center text-xs font-bold text-[#172033] uppercase tracking-wider mb-2.5">
              <Sun className="w-4 h-4 mr-1.5 text-[#2563EB]" />
              Mode Kontras Warna
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setContrast('normal')}
                className={`p-2.5 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.contrast === 'normal'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                    : 'border-slate-200 bg-[#FFFFFF] text-[#172033] hover:bg-slate-50'
                }`}
              >
                Standar
              </button>
              <button
                type="button"
                onClick={() => setContrast('high')}
                className={`p-2.5 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.contrast === 'high'
                    ? 'border-black bg-black text-white'
                    : 'border-slate-300 bg-slate-100 text-black hover:bg-slate-200'
                }`}
              >
                Kontras Tinggi
              </button>
              <button
                type="button"
                onClick={() => setContrast('yellow-black')}
                className={`p-2.5 text-xs font-bold rounded-2xl border text-center transition-all cursor-pointer ${
                  settings.contrast === 'yellow-black'
                    ? 'border-yellow-400 bg-black text-yellow-400 ring-2 ring-yellow-400'
                    : 'border-slate-800 bg-slate-900 text-yellow-300'
                }`}
              >
                Kuning-Hitam
              </button>
            </div>
          </div>

          {/* 3. Jarak Huruf & Teks */}
          <div>
            <label className="flex items-center text-xs font-bold text-[#172033] uppercase tracking-wider mb-2.5">
              <Sparkles className="w-4 h-4 mr-1.5 text-[#F4B942]" />
              Spasi Antar Kata & Baris
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFontSpacing('normal')}
                className={`p-2 text-xs rounded-2xl border text-center font-bold transition-all cursor-pointer ${
                  settings.fontSpacing === 'normal'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                    : 'border-slate-200 text-[#172033] hover:bg-slate-50'
                }`}
              >
                Standar
              </button>
              <button
                type="button"
                onClick={() => setFontSpacing('wide')}
                className={`p-2 text-xs rounded-2xl border text-center font-bold transition-all cursor-pointer ${
                  settings.fontSpacing === 'wide'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                    : 'border-slate-200 text-[#172033] hover:bg-slate-50'
                }`}
              >
                Lebar
              </button>
              <button
                type="button"
                onClick={() => setFontSpacing('extra-wide')}
                className={`p-2 text-xs rounded-2xl border text-center font-bold transition-all cursor-pointer ${
                  settings.fontSpacing === 'extra-wide'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                    : 'border-slate-200 text-[#172033] hover:bg-slate-50'
                }`}
              >
                Sangat Lebar
              </button>
            </div>
          </div>

          {/* 4. Fitur Ramah Disleksia, Motion, dan Reading Line */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setDyslexicFont(!settings.dyslexicFont)}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-[#F8FAF7] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <BookOpen className="w-4 h-4 text-[#0F766E]" />
                <span className="text-xs font-bold text-[#172033]">Font Ramah Disleksia</span>
              </div>
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                  settings.dyslexicFont ? 'bg-[#0F766E] border-[#0F766E] text-white' : 'border-slate-300'
                }`}
              >
                {settings.dyslexicFont && <Check className="w-4 h-4" />}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setReducedMotion(!settings.reducedMotion)}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-[#F8FAF7] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <Minimize2 className="w-4 h-4 text-[#2563EB]" />
                <div>
                  <span className="text-xs font-bold text-[#172033] block">Kurangi Animasi (Reduce Motion)</span>
                  <span className="text-[11px] text-slate-500">Mencegah efek pusing bagi sensitivitas visual</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                  settings.reducedMotion ? 'bg-[#2563EB] border-[#2563EB] text-white' : 'border-slate-300'
                }`}
              >
                {settings.reducedMotion && <Check className="w-4 h-4" />}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setReadingLine(!settings.readingLine)}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-[#F8FAF7] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <Eye className="w-4 h-4 text-[#F4B942]" />
                <div>
                  <span className="text-xs font-bold text-[#172033] block">Garis Pemandu Baca</span>
                  <span className="text-[11px] text-slate-500">Menampilkan garis sorot pembaca mengikuti kursor</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                  settings.readingLine ? 'bg-[#F4B942] border-[#F4B942] text-[#172033]' : 'border-slate-300'
                }`}
              >
                {settings.readingLine && <Check className="w-4 h-4 font-bold" />}
              </div>
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={resetAll}
            className="flex items-center text-xs font-bold text-slate-500 hover:text-red-600 py-2 px-3 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Reset Pengaturan
          </button>
          <button
            type="button"
            onClick={() => setIsToolbarOpen(false)}
            className="py-2.5 px-5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Terapkan & Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
