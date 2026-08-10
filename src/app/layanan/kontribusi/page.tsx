import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Users,
  Heart,
  Handshake,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Sparkles,
} from 'lucide-react';

export const metadata = {
  title: 'Kontribusi & Kemitraan Inklusi | Oemah Cherbon Inklusi',
  description: 'Pusat partisipasi masyarakat: Pendaftaran Relawan, Donasi Program Disabilitas, dan Pengajuan Kemitraan Lembaga bersama OCI.',
};

export default function KontribusiPage() {
  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-[#172033] bg-[#F4B942] px-3.5 py-1.5 rounded-full shadow-xs">
            Gerakan Bersama
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Kanal Kontribusi & Kemitraan Inklusi
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Wujudkan Kabupaten Cirebon yang ramah, setara, dan berkeadilan melalui peran aktif Anda sebagai relawan, donatur, atau mitra kolaborasi.
          </p>
        </div>
      </section>

      {/* Main 3 Contribution Pillars */}
      <section className="py-16 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 1. Relawan Inklusi */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-slate-200/90 p-8 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                  <Users className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] bg-[#0F766E]/10 px-2 py-0.5 rounded">
                    Kawan Inklusi
                  </span>
                  <h2 className="text-xl font-bold text-[#172033]">Pendaftaran Relawan</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Bergabunglah menjadi bagian dari tim penggerak OCI di bidang pendampingan lapangan, literasi digital, desain grafis, pelatihan vokasi, atau penerjemah bahasa isyarat (BISINDO).
                </p>
                <div className="space-y-2 pt-2 text-xs text-[#172033]">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>Fleksibilitas waktu (Event / Rutin)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>Sertifikat kerelawanan & jejaring sosial</span>
                  </div>
                </div>
              </div>

              <Link
                href="/relawan"
                className="w-full py-3 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-2xl transition-all text-center flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <span>Daftar Relawan Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 2. Donasi Program */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#F4B942]/40 p-8 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#F4B942]/10 rounded-bl-full pointer-events-none" />
              <div className="space-y-4 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                  <Heart className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a5704] bg-[#F4B942]/20 px-2 py-0.5 rounded">
                    Dukungan Nyata
                  </span>
                  <h2 className="text-xl font-bold text-[#172033]">Salurkan Donasi</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Bantu pengadaan kursi roda adaptif, tongkat sensorik tunanetra, modal usaha mandiri perajin difabel, dan beasiswa vokasi inklusif.
                </p>
                <div className="space-y-2 pt-2 text-xs text-[#172033]">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F4B942] shrink-0" />
                    <span>Rekening resmi organisasi terverifikasi</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F4B942] shrink-0" />
                    <span>Laporan transparansi keuangan berkala</span>
                  </div>
                </div>
              </div>

              <Link
                href="/donasi"
                className="w-full py-3 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] text-xs font-black rounded-2xl transition-all text-center flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <span>Salurkan Donasi Program</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 3. Kemitraan & Kolaborasi */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-slate-200/90 p-8 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                  <Handshake className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 px-2 py-0.5 rounded">
                    Sinergi Strategis
                  </span>
                  <h2 className="text-xl font-bold text-[#172033]">Kolaborasi Lembaga</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Terbuka bagi Perguruan Tinggi (KKN/Penelitian Inklusi), Program CSR Perusahaan, Dinas Pemerintah Daerah, dan Komunitas Sosial.
                </p>
                <div className="space-y-2 pt-2 text-xs text-[#172033]">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>Penyusunan MoU & PKS resmi</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>Implementasi program berdampak terukur</span>
                  </div>
                </div>
              </div>

              <Link
                href="/kolaborasi"
                className="w-full py-3 bg-[#172033] hover:bg-slate-800 text-white text-xs font-bold rounded-2xl transition-all text-center flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <span>Ajukan Proposal Kemitraan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Transparansi Card */}
          <div className="p-8 bg-[#0F766E]/5 rounded-3xl border border-[#0F766E]/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#172033] flex items-center">
                <FileCheck className="w-5 h-5 mr-2 text-[#0F766E]" />
                Akuntabilitas & Laporan Transparansi Keuangan
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kami berkomitmen menjaga amanah publik melalui penerbitan laporan keuangan triwulanan dan tahunan yang diaudit.
              </p>
            </div>
            <Link
              href="/transparansi"
              className="px-6 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl transition-all shrink-0 shadow-xs"
            >
              Lihat Laporan Keuangan ➔
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
