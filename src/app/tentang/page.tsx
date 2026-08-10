import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  ShieldCheck,
  Heart,
  Eye,
  Users,
  Target,
  Sparkles,
  Award,
  CheckCircle2,
  Building2,
  Calendar,
  Compass,
  ArrowRight,
  Lightbulb,
  Scale,
  Handshake,
  Lock,
} from 'lucide-react';

export const metadata = {
  title: 'Tentang Kami | Oemah Cherbon Inklusi (OCI)',
  description: 'Profil, sejarah, visi misi, nilai-nilai dasar, struktur tim, dan mitra strategis Oemah Cherbon Inklusi.',
};

export default function AboutPage() {
  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH AMBIENT ANIMATION & VIBRANT GRADIENTS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-20 lg:py-28">
        {/* Animated ambient gradient orbs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2563EB]/25 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#0F766E]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F4B942] text-xs font-black tracking-wider uppercase shadow-md animate-float">
            <Sparkles className="w-4 h-4 text-[#F4B942]" />
            <span>Profil & Rekam Jejak Gerakan</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Mengenal <span className="text-[#F4B942] underline decoration-[#2563EB]/60 underline-offset-8">Oemah Cherbon Inklusi</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Organisasi yang lahir dari aspirasi bersama untuk mewujudkan Kabupaten Cirebon yang ramah, mandiri, dan berkeadilan bagi seluruh penyandang disabilitas.
          </p>
        </div>
      </section>

      {/* 2. PROFIL & FILOSOFI SECTION */}
      <section className="py-20 bg-[#F8FAF7]" aria-labelledby="about-profile-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0F766E]/10 border border-[#0F766E]/20 text-[#0F766E] text-xs font-black uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>Siapa OCI?</span>
              </div>

              <h2 id="about-profile-title" className="text-2xl sm:text-4xl font-black text-[#172033] leading-tight">
                Wadah Kolaborasi Menuju Kesetaraan Hak yang Berkelanjutan
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong>Oemah Cherbon Inklusi (OCI)</strong> merupakan platform dan simpul gerakan sosial kemanusiaan yang berpusat di Kabupaten Cirebon. Kami mendedikasikan kerja-kerja organisasi pada empat pilar terpadu:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                      <Target className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#172033]">Pemberdayaan Vokasi</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center shrink-0">
                      <Scale className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#172033]">Advokasi Hukum & Sosial</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#172033]">Edukasi & Sekolah Inklusi</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                      <Eye className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#172033]">Aksesibilitas Fasilitas</span>
                  </div>
                </div>
                <p className="pt-2">
                  Bagi kami, disabilitas bukanlah halangan untuk berkarya dan berdaya. Pendekatan kami bertumpu pada <em>Human Rights-Based Model</em> (model pemenuhan hak asasi manusia), bukan sekadar pendekatan belas kasihan.
                </p>
              </div>
            </div>

            {/* Right Visual Image Card with Floating Accents */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative border backdrop glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-[#0F766E] via-[#2563EB] to-[#F4B942] rounded-3xl opacity-30 blur-xl animate-pulse-slow" />

                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 sm:aspect-5/4 group">
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&auto=format&fit=crop&q=80"
                    alt="Kegiatan forum diskusi dan pelatihan inklusif OCI di Cirebon"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-left">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#172033] bg-[#F4B942] px-2 py-0.5 rounded shadow-xs">
                      Gotong Royong
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-1.5 leading-snug">
                      Merangkul Semua Ragam Disabilitas Menuju Kemandirian Nyata
                    </h3>
                  </div>
                </div>

                {/* Floating Stat Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3.5 animate-float hidden sm:flex">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#0b5953] text-white flex items-center justify-center font-black text-lg shadow-md shadow-[#0F766E]/20">
                    6+
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Tahun Pengabdian</div>
                    <div className="text-sm font-black text-[#172033]">Sejak 2020 di Cirebon</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI DENGAN DESAIN KARTU HIDUP & BERWARNA */}
      <section className="py-20 bg-white border-y border-slate-200/80" aria-labelledby="vision-mission-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-2 mb-14">
            <span className="text-xs font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full">
              Arah & Tujuan
            </span>
            <h2 id="vision-mission-title" className="text-2xl sm:text-4xl font-black text-[#172033]">
              Visi & Misi Perjuangan
            </h2>
            <p className="text-sm text-slate-600">
              Komitmen jangka panjang untuk menghadirkan perubahan yang berdampak langsung bagi masyarakat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card Visi */}
            <div className="relative bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border-2 border-[#0F766E]/30 shadow-md card-hover-effect flex flex-col justify-between space-y-6 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#0F766E] to-[#2563EB]" />
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shadow-xs">
                  <Compass className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-[#0F766E]">Cita-Cita Utama</span>
                  <h3 className="text-2xl font-black text-[#172033]">Visi Kami</h3>
                </div>
                <p className="text-sm sm:text-base text-[#172033] font-semibold leading-relaxed p-5 bg-[#F8FAF7] rounded-2xl border border-slate-100 italic">
                  "Terwujudnya masyarakat Cirebon yang inklusif, berkeadilan, dan setara, di mana setiap penyandang disabilitas memiliki kemandirian, ruang berekspresi, dan pemenuhan hak asasi tanpa diskriminasi."
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs font-bold text-[#0F766E]">
                <Sparkles className="w-4 h-4 text-[#F4B942]" />
                <span>Menuju Kabupaten Cirebon Ramah Disabilitas 2030</span>
              </div>
            </div>

            {/* Card Misi */}
            <div className="relative bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border-2 border-[#F4B942]/50 shadow-md card-hover-amber flex flex-col justify-between space-y-6 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#F4B942] to-[#2563EB]" />
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center shadow-xs">
                  <Target className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-[#8a5704]">Langkah Nyata</span>
                  <h3 className="text-2xl font-black text-[#172033]">Misi Strategis</h3>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-[#172033]">
                  <li className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F8FAF7] transition-colors">
                    <div className="w-5 h-5 rounded-md bg-[#0F766E] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <span className="font-medium">Meningkatkan kapasitas vokasi & kewirausahaan mandiri penyandang disabilitas.</span>
                  </li>
                  <li className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F8FAF7] transition-colors">
                    <div className="w-5 h-5 rounded-md bg-[#0F766E] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <span className="font-medium">Memberikan pendampingan hukum dan fasilitasi pemenuhan dokumen kependudukan sipil.</span>
                  </li>
                  <li className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F8FAF7] transition-colors">
                    <div className="w-5 h-5 rounded-md bg-[#0F766E] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <span className="font-medium">Mengawal perumusan dan pengawasan regulasi Perda ramah disabilitas di Pemkab Cirebon.</span>
                  </li>
                  <li className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F8FAF7] transition-colors">
                    <div className="w-5 h-5 rounded-md bg-[#0F766E] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <span className="font-medium">Mendorong penyediaan infrastruktur dan fasilitas publik yang berstandar aksesibilitas tinggi.</span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center space-x-2 text-xs font-bold text-[#8a5704]">
                <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
                <span>Akuntabel, Transparan, & Human-Centered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIMA NILAI DASAR OCI (WARNA LEBIH HIDUP & INTERAKTIF) */}
      <section className="py-20 bg-[#F8FAF7]" aria-labelledby="values-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-2 mb-14">
            <span className="text-xs font-black uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full">
              Prinsip Kerja
            </span>
            <h2 id="values-title" className="text-2xl sm:text-4xl font-black text-[#172033]">
              Nilai-Nilai Dasar OCI
            </h2>
            <p className="text-sm text-slate-600">Prinsip moral dan etika yang menjiwai setiap langkah kerja dan kolaborasi kami.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Nilai 01 - Kesetaraan (#0F766E) */}
            <div className="group bg-[#FFFFFF] p-6 rounded-3xl border-2 border-transparent hover:border-[#0F766E] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-2 relative overflow-hidden">
              <div className="w-full h-1.5 bg-[#0F766E] absolute top-0 left-0 rounded-t-3xl" />
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                  01
                </div>
                <div className="text-base font-black text-[#172033] group-hover:text-[#0F766E] transition-colors">
                  Kesetaraan
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Menghargai martabat setiap insan setara di hadapan hukum, sosial, dan ruang kehidupan tanpa pengecualian.
                </p>
              </div>
              <div className="text-[10px] font-bold text-[#0F766E] uppercase tracking-wider">
                Hak Asasi Manusia
              </div>
            </div>

            {/* Nilai 02 - Kemandirian (#F4B942) */}
            <div className="group bg-[#FFFFFF] p-6 rounded-3xl border-2 border-transparent hover:border-[#F4B942] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-2 relative overflow-hidden">
              <div className="w-full h-1.5 bg-[#F4B942] absolute top-0 left-0 rounded-t-3xl" />
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                  02
                </div>
                <div className="text-base font-black text-[#172033] group-hover:text-[#8a5704] transition-colors">
                  Kemandirian
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Membuka ruang pemberdayaan produktif agar difabel mampu berdaya mandiri secara ekonomi dan sosial.
                </p>
              </div>
              <div className="text-[10px] font-bold text-[#8a5704] uppercase tracking-wider">
                Karya & Vokasi
              </div>
            </div>

            {/* Nilai 03 - Aksesibilitas (#2563EB) */}
            <div className="group bg-[#FFFFFF] p-6 rounded-3xl border-2 border-transparent hover:border-[#2563EB] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-2 relative overflow-hidden">
              <div className="w-full h-1.5 bg-[#2563EB] absolute top-0 left-0 rounded-t-3xl" />
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                  03
                </div>
                <div className="text-base font-black text-[#172033] group-hover:text-[#2563EB] transition-colors">
                  Aksesibilitas
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Meniadakan hambatan arsitektural fisik, sensorik, dan komunikasi dalam setiap layanan publik.
                </p>
              </div>
              <div className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider">
                Universal Design
              </div>
            </div>

            {/* Nilai 04 - Kolaborasi (#10B981) */}
            <div className="group bg-[#FFFFFF] p-6 rounded-3xl border-2 border-transparent hover:border-emerald-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-2 relative overflow-hidden">
              <div className="w-full h-1.5 bg-emerald-500 absolute top-0 left-0 rounded-t-3xl" />
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                  04
                </div>
                <div className="text-base font-black text-[#172033] group-hover:text-emerald-800 transition-colors">
                  Kolaborasi
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Merajut sinergi multipihak: pemerintah daerah, perguruan tinggi, dunia usaha, dan komunitas lokal.
                </p>
              </div>
              <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                Pentahelix Sinergi
              </div>
            </div>

            {/* Nilai 05 - Integritas (#8B5CF6) */}
            <div className="group bg-[#FFFFFF] p-6 rounded-3xl border-2 border-transparent hover:border-purple-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-2 relative overflow-hidden">
              <div className="w-full h-1.5 bg-purple-500 absolute top-0 left-0 rounded-t-3xl" />
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-800 flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                  05
                </div>
                <div className="text-base font-black text-[#172033] group-hover:text-purple-800 transition-colors">
                  Integritas
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mengedepankan keterbukaan informasi publik, akuntabilitas audit, dan komitmen tulus melayani.
                </p>
              </div>
              <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                Transparansi Penuh
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TIMELINE SEJARAH DENGAN GARIS GLOWING */}
      <section className="py-20 bg-white border-t border-slate-200/80" aria-labelledby="history-timeline-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-16">
            <span className="text-xs font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full">
              Jejak Langkah
            </span>
            <h2 id="history-timeline-title" className="text-2xl sm:text-4xl font-black text-[#172033]">
              Perjalanan Gerakan OCI (2020 — 2026)
            </h2>
            <p className="text-sm text-slate-600">
              Tahapan penting evolusi dari inisiasi kelompok akar rumput hingga menjadi ekosistem digital inklusi terpadu.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-8 before:w-1 before:bg-gradient-to-b before:from-[#0F766E] before:via-[#2563EB] before:to-[#F4B942]">
            {/* 2020 */}
            <div className="relative flex items-start space-x-6 group">
              <div className="w-16 h-16 rounded-2xl bg-[#0F766E] text-white font-black text-lg flex items-center justify-center shrink-0 z-10 shadow-lg shadow-[#0F766E]/25 group-hover:scale-110 transition-transform">
                2020
              </div>
              <div className="p-6 sm:p-7 rounded-3xl bg-[#F8FAF7] border border-slate-200 shadow-xs hover:shadow-md transition-all flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-[#172033]">Awal Perjalanan & Inisiasi Komunitas</h4>
                  <span className="text-[10px] font-bold text-[#0F766E] bg-[#0F766E]/10 px-2 py-0.5 rounded">Fase Inisiasi</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pertemuan awal perwakilan kelompok difabel dan pemerhati hak asasi di Sumber, Cirebon, untuk membentuk wadah gotong royong advokasi sosial dan penyaluran bantuan masa pandemi.
                </p>
              </div>
            </div>

            {/* 2022 */}
            <div className="relative flex items-start space-x-6 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2563EB] text-white font-black text-lg flex items-center justify-center shrink-0 z-10 shadow-lg shadow-[#2563EB]/25 group-hover:scale-110 transition-transform">
                2022
              </div>
              <div className="p-6 sm:p-7 rounded-3xl bg-[#F8FAF7] border border-slate-200 shadow-xs hover:shadow-md transition-all flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-[#172033]">Program Pemberdayaan Vokasi & Inkubasi Batik</h4>
                  <span className="text-[10px] font-bold text-[#2563EB] bg-[#2563EB]/10 px-2 py-0.5 rounded">Kemandirian</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Peluncuran inkubasi perajin batik tulis Mega Mendung inklusif di Trusmi, pelatihan kuliner lokal empal gentong, dan pembukaan akses pembiayaan usaha mikro difabel.
                </p>
              </div>
            </div>

            {/* 2024 */}
            <div className="relative flex items-start space-x-6 group">
              <div className="w-16 h-16 rounded-2xl bg-[#0F766E] text-white font-black text-lg flex items-center justify-center shrink-0 z-10 shadow-lg shadow-[#0F766E]/25 group-hover:scale-110 transition-transform">
                2024
              </div>
              <div className="p-6 sm:p-7 rounded-3xl bg-[#F8FAF7] border border-slate-200 shadow-xs hover:shadow-md transition-all flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-[#172033]">Advokasi Kebijakan Raperda Disabilitas</h4>
                  <span className="text-[10px] font-bold text-[#0F766E] bg-[#0F766E]/10 px-2 py-0.5 rounded">Kebijakan Daerah</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Audiensi intensif bersama Komisi IV DPRD Kabupaten Cirebon dan perumusan naskah akademis Raperda Pemenuhan Hak Penyandang Disabilitas bersama pakar hukum.
                </p>
              </div>
            </div>

            {/* 2026 */}
            <div className="relative flex items-start space-x-6 group">
              <div className="w-16 h-16 rounded-2xl bg-[#F4B942] text-[#172033] font-black text-lg flex items-center justify-center shrink-0 z-10 shadow-lg shadow-[#F4B942]/30 group-hover:scale-110 transition-transform ring-4 ring-white">
                2026
              </div>
              <div className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-[#F4B942] shadow-md hover:shadow-xl transition-all flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-[#172033]">Ekosistem Platform Digital Inklusi OCI</h4>
                  <span className="text-[10px] font-black text-[#172033] bg-[#F4B942] px-2 py-0.5 rounded">Era Digital</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Peluncuran portal digital satu pintu: posko pengaduan aspirasi bertiket, peta fasilitas publik ramah disabilitas Cirebon, katalog karya UMKM, dan kanal partisipasi terbuka.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MITRA STRATEGIS & KOLABORASI */}
      <section className="py-20 bg-[#F8FAF7]" aria-labelledby="partners-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full">
              Sinergi Lembaga
            </span>
            <h2 id="partners-title" className="text-2xl sm:text-3xl font-black text-[#172033]">
              Bekerjasama Bersama Lembaga & Komunitas
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
              Pemerintah Kabupaten Cirebon, Perguruan Tinggi, Organisasi Penyandang Disabilitas, dan Dunia Usaha.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-2">
            <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1.5 transition-all text-xs font-bold text-[#172033] flex flex-col items-center justify-center space-y-2 group">
              <span className="text-2xl group-hover:scale-125 transition-transform">🏛️</span>
              <span>Pemkab & DPRD Kab. Cirebon</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1.5 transition-all text-xs font-bold text-[#172033] flex flex-col items-center justify-center space-y-2 group">
              <span className="text-2xl group-hover:scale-125 transition-transform">🎓</span>
              <span>UIN Siber SSC Cirebon</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1.5 transition-all text-xs font-bold text-[#172033] flex flex-col items-center justify-center space-y-2 group">
              <span className="text-2xl group-hover:scale-125 transition-transform">🏥</span>
              <span>RSUD Waled & Dinkes Cirebon</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1.5 transition-all text-xs font-bold text-[#172033] flex flex-col items-center justify-center space-y-2 group">
              <span className="text-2xl group-hover:scale-125 transition-transform">🤝</span>
              <span>Koalisi Organisasi Difabel</span>
            </div>
          </div>

          {/* CTA Box */}
          <div className="pt-8">
            <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-[#0F766E] to-[#172033] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
              <div className="space-y-1">
                <h3 className="text-base font-black text-white">Ingin Berkolaborasi Bersama OCI?</h3>
                <p className="text-xs text-teal-100">Buka peluang program kemitraan bersama lembaga Anda.</p>
              </div>
              <Link
                href="/layanan/kontribusi"
                className="px-5 py-2.5 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] text-xs font-black rounded-xl transition-all shadow-md shrink-0 hover:scale-105"
              >
                Ajukan Kemitraan ➔
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
