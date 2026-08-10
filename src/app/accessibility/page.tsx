import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Eye,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'Pernyataan Aksesibilitas | Oemah Cherbon Inklusi',
  description: 'Komitmen aksesibilitas digital WCAG 2.1 AA platform Oemah Cherbon Inklusi.',
};

export default function AccessibilityStatementPage() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Aksesibilitas Digital
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Pernyataan Aksesibilitas Web
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Komitmen kami untuk memastikan platform digital OCI dapat diakses oleh semua orang, termasuk pengguna pembaca layar (screen reader) dan ragam disabilitas sensorik/motorik.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Standar Kepatuhan (WCAG 2.1 AA)</h2>
            <p>
              Oemah Cherbon Inklusi berkomitmen mematuhi pedoman Web Content Accessibility Guidelines (WCAG) 2.1 level AA yang ditetapkan oleh W3C. Prinsip utama yang kami terapkan mencakup:
            </p>
            <ul className="space-y-2 pl-4 list-disc">
              <li><strong>Dapat Dipersepsikan (Perceivable):</strong> Seluruh foto dilengkapi alt-text deskriptif, rasio kontras warna tinggi, dan dukungan mode kontras kuning-hitam.</li>
              <li><strong>Dapat Dioperasikan (Operable):</strong> Navigasi keyboard penuh dengan focus ring jelas, tombol skip-to-content, dan kontrol dialog modal berbasis ARIA.</li>
              <li><strong>Dapat Dipahami (Understandable):</strong> Bahasa Indonesia yang jelas, pesan error formulir yang kontekstual, dan tipografi ramah pembaca disleksia.</li>
              <li><strong>Kokoh (Robust):</strong> Kode semantik HTML5 modern yang kompatibel dengan berbagai teknologi asistif (NVDA, JAWS, TalkBack, VoiceOver).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Toolbar Aksesibilitas Bawaan</h2>
            <p>
              Pengunjung dapat menyesuaikan preferensi tampilan kapan saja melalui tombol <strong>Aksesibilitas</strong> di bagian atas halaman:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs">🔍 Zoom Ukuran Teks</span>
                <span className="text-xs text-slate-500">Pilihan 100%, 115%, hingga 130%.</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs">🌓 Mode Kontras Tinggi</span>
                <span className="text-xs text-slate-500">Mode standar, kontras tinggi, & kuning di atas hitam.</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs">📖 Font Ramah Disleksia</span>
                <span className="text-xs text-slate-500">Spasi kata dan huruf lebih lebar.</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block text-xs">🚫 Kurangi Animasi (Reduce Motion)</span>
                <span className="text-xs text-slate-500">Meniadakan animasi bagi pengguna sensitif.</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-teal-50 rounded-2xl border border-teal-200 space-y-2">
            <h3 className="text-base font-bold text-teal-950">Masukan & Bantuan Aksesibilitas</h3>
            <p className="text-xs text-teal-900">
              Jika Anda mengalami kesulitan dalam mengakses konten di situs ini, silakan hubungi tim kami di <a href="mailto:halo@oemahcherbondinklusi.org" className="underline font-bold">halo@oemahcherbondinklusi.org</a> atau WhatsApp <a href="https://wa.me/6282123456789" className="underline font-bold">+62 821-2345-6789</a>.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
