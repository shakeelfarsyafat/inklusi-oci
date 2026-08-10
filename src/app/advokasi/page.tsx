import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  ShieldCheck,
  FileText,
  HeartHandshake,
  Users,
  Scale,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const metadata = {
  title: 'Advokasi & Hak Disabilitas | Oemah Cherbon Inklusi',
  description: 'Pengawalan kebijakan daerah, posko aspirasi masyarakat, dan pendampingan hukum pemenuhan hak disabilitas Cirebon.',
};

export default function AdvokasiOverviewPage() {
  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Suara untuk Inklusi
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Advokasi Kebijakan & Pemenuhan Hak
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            OCI mendorong pemenuhan hak penyandang disabilitas melalui edukasi kritis, pendampingan hukum, partisipasi masyarakat, dan advokasi kebijakan publik di Kabupaten Cirebon.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/advokasi/aspirasi"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black rounded-xl shadow-lg transition-all"
            >
              Sampaikan Aspirasi Publik
            </Link>
            <Link
              href="/layanan/pendampingan"
              className="px-6 py-3 bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
            >
              Pengajuan Pendampingan Kasus
            </Link>
          </div>
        </div>
      </section>

      {/* Isu & Fokus Advokasi */}
      <section className="py-16 bg-white" aria-labelledby="advocacy-pillars-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 id="advocacy-pillars-title" className="text-2xl sm:text-3xl font-black text-slate-900">
              Isu Strategis yang Kami Perjuangkan
            </h2>
            <p className="text-sm text-slate-600">
              Menghilangkan hambatan struktural yang menghalangi hak warga negara.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Perlindungan Hukum & Anti-Diskriminasi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Menyediakan layanan konsultasi hukum dan mediasi dalam kasus penolakan layanan publik, diskriminasi ketenagakerjaan, dan pelanggaran hak asasi difabel.
              </p>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Pengawalan Perda Disabilitas Cirebon</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Terus mengawal komitmen legislatif dan eksekutif daerah untuk memastikan alokasi anggaran dan regulasi yang berpihak pada pemenuhan hak penyandang disabilitas.
              </p>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Aksesibilitas Fasilitas & Transportasi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mendorong standar ramah disabilitas di kantor pelayanan umum, fasilitas kesehatan, trotoar pejalan kaki, dan armada angkutan di Cirebon.
              </p>
            </div>
          </div>

          {/* Privacy Guarantee Banner */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-teal-600 rounded-2xl text-white shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Privasi & Perlindungan Data Terjamin</h3>
                <p className="text-xs text-slate-300">Seluruh laporan aspirasi dan pendampingan dienkripsi dan diproses secara rahasia oleh tim berwenang.</p>
              </div>
            </div>
            <Link
              href="/privacy"
              className="text-xs font-bold text-teal-300 hover:text-teal-200 underline whitespace-nowrap"
            >
              Pelajari Kebijakan Privasi
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
