import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { InclusionMap } from '@/components/map/InclusionMap';
import {
  Layers,
  FileText,
  HeartHandshake,
  MapPin,
  Users,
  Heart,
  Handshake,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  Sparkles,
  Lock,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Pusat Layanan & Inklusi | Oemah Cherbon Inklusi',
  description: 'Layanan advokasi, pendampingan kasus, peta fasilitas ramah disabilitas Cirebon, pendaftaran relawan, donasi, dan kemitraan kolaborasi.',
};

export default async function LayananUnifiedPage() {
  const places = await prisma.inclusionPlace.findMany({
    orderBy: { category: 'asc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-[#172033] bg-[#F4B942] px-3.5 py-1.5 rounded-full shadow-xs">
            Pusat Layanan Terpadu
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Layanan, Advokasi & Fasilitas Inklusi
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Portal satu pintu untuk menyampaikan aspirasi publik, mengajukan pendampingan kasus, mengakses peta fasilitas ramah disabilitas Cirebon, dan berpartisipasi dalam gerakan inklusi.
          </p>
        </div>
      </section>

      {/* Grid 4 Layanan Utama */}
      <section className="py-16 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section 1: Layanan Advokasi & Pendampingan */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">Advokasi & Hak</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#172033]">
                Layanan Advokasi & Pendampingan Kasus
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Layanan terbuka untuk pemenuhan hak asasi, konsultasi hukum, dan fasilitasi dokumen bagi penyandang disabilitas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Aspirasi */}
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#172033]">Posko Aspirasi & Pengaduan Publik</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Sampaikan laporan terkait hambatan aksesibilitas fasilitas umum, diskriminasi layanan, atau usulan kebijakan daerah. Dapatkan nomor tiket pelacakan otomatis (contoh: <code>ASP-2026-000124</code>).
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Pelacakan Terbuka</span>
                  <Link
                    href="/layanan/aspirasi"
                    className="inline-flex items-center text-xs font-bold text-[#0F766E] hover:text-[#0b5953]"
                  >
                    <span>Kirim & Lacak Aspirasi</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Card 2: Pendampingan */}
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#172033]">Permohonan Pendampingan Kasus</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Bantuan pendampingan pembuatan KTP-el/BPJS, pendampingan hukum pro bono, asesmen alat bantu mobilitas, dan pendampingan sekolah inklusi dengan standar kerahasiaan data yang ketat.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium flex items-center">
                    <Lock className="w-3.5 h-3.5 mr-1 text-[#0F766E]" /> Data Privat & Rahasia
                  </span>
                  <Link
                    href="/layanan/pendampingan"
                    className="inline-flex items-center text-xs font-bold text-[#8a5704] hover:text-[#5c3a03]"
                  >
                    <span>Ajukan Pendampingan</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Peta Inklusi Cirebon */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">Aksesibilitas Daerah</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#172033]">
                Peta Inklusi Fasilitas Publik Cirebon
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Direktori interaktif fasilitas publik yang telah diverifikasi memiliki sarana ramah disabilitas (Ram, Toilet Difabel, Guiding Block, JBI).
              </p>
            </div>

            <InclusionMap places={places} />
          </div>

          {/* Section 3: Kanal Partisipasi & Kontribusi */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="space-y-1 text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">Partisipasi Publik</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#172033]">
                Mari Berkontribusi Bersama OCI
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Pilih peran Anda untuk mempercepat terwujudnya Kabupaten Cirebon yang inklusif dan ramah untuk semua.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Relawan */}
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#172033]">Jadi Relawan Inklusi</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Salurkan keahlian di bidang pendidikan, IT, desain, bahasa isyarat, dokumentasi, atau pendampingan lapangan.
                  </p>
                </div>
                <Link
                  href="/relawan"
                  className="w-full py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white rounded-xl text-xs font-bold transition-all text-center"
                >
                  Daftar Jadi Relawan
                </Link>
              </div>

              {/* Donasi */}
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#172033]">Donasi Program & Alat Bantu</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Dukung pengadaan kursi roda adaptif, tongkat sensorik, dan beasiswa vokasi kemandirian wirausaha difabel.
                  </p>
                </div>
                <Link
                  href="/donasi"
                  className="w-full py-2.5 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] rounded-xl text-xs font-black transition-all text-center"
                >
                  Salurkan Donasi
                </Link>
              </div>

              {/* Kolaborasi */}
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                    <Handshake className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#172033]">Kemitraan & Kolaborasi</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Terbuka bagi Perguruan Tinggi, CSR Perusahaan, Instansi Pemerintah, dan Komunitas untuk program bersama.
                  </p>
                </div>
                <Link
                  href="/kolaborasi"
                  className="w-full py-2.5 bg-[#172033] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all text-center"
                >
                  Ajukan Kemitraan
                </Link>
              </div>
            </div>
          </div>

          {/* Section 4: Regulasi Kebijakan */}
          <div className="p-8 bg-[#FFFFFF] rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#172033] flex items-center">
                <BookOpen className="w-4 h-4 mr-2 text-[#0F766E]" />
                Repositori Regulasi & Kebijakan Hak Disabilitas
              </h3>
              <p className="text-xs text-slate-600">
                Unduh salinan resmi Undang-Undang No. 8/2016, Perda Jabar No. 7/2013, dan kajian advokasi Pemkab Cirebon.
              </p>
            </div>
            <Link
              href="/regulasi"
              className="px-5 py-2.5 bg-[#0F766E]/10 hover:bg-[#0F766E]/20 text-[#0F766E] text-xs font-bold rounded-xl transition-colors shrink-0"
            >
              Buka Repositori Regulasi ➔
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
