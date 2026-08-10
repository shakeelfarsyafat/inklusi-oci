'use client';

import React, { useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Copy,
  Check,
  Building,
  HeartHandshake,
} from 'lucide-react';

const GOOGLE_MAPS_SHARE_URL = 'https://share.google/zlILOXR4NgAhMn7yw';
const GOOGLE_MAPS_EMBED_URL = 'https://maps.google.com/maps?q=-6.762142,108.481545&hl=id&z=16&output=embed';
const ADDRESS_TEXT = 'Jl. R. Dewi Sartika No. 18, Sumber, Kabupaten Cirebon, Jawa Barat 45611';

export default function KontakPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(ADDRESS_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH AMBIENT ANIMATION & VIBRANT GRADIENTS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/25 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F4B942] text-xs font-black tracking-wider uppercase shadow-md animate-float">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Pusat Informasi & Sekretariat</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Hubungi <span className="text-[#F4B942] underline decoration-[#2563EB]/50 underline-offset-8">Oemah Cherbon Inklusi</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Pintu komunikasi terbuka untuk audiensi, konsultasi, usulan kolaborasi program, permohonan pendampingan, serta kunjungan langsung ke kantor sekretariat.
          </p>
        </div>
      </section>

      {/* 2. CONTACT CARDS & INTERACTIVE MAP SECTION */}
      <section className="py-16 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 3 Top Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sekretariat */}
            <div className="bg-[#FFFFFF] p-8 rounded-3xl border-2 border-transparent hover:border-[#0F766E] shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-black text-[#172033]">Kantor Sekretariat</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {ADDRESS_TEXT}
                </p>
              </div>
              <div className="pt-2 text-xs font-bold text-[#0F766E] flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-[#0F766E]" />
                <span>Senin - Jumat (08.30 - 16.30 WIB)</span>
              </div>
            </div>

            {/* Hotline WhatsApp */}
            <div className="bg-[#FFFFFF] p-8 rounded-3xl border-2 border-transparent hover:border-[#F4B942] shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-black text-[#172033]">Hotline & WhatsApp</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Layanan komunikasi responsif untuk permohonan pendampingan dan informasi organisasi.
                </p>
              </div>
              <a
                href="https://wa.me/6282123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] rounded-xl text-xs font-black transition-all text-center flex items-center justify-center space-x-1.5 shadow-2xs hover:scale-102"
              >
                <span>Chat WhatsApp: +62 821-2345-6789</span>
              </a>
            </div>

            {/* Email Resmi */}
            <div className="bg-[#FFFFFF] p-8 rounded-3xl border-2 border-transparent hover:border-[#2563EB] shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-black text-[#172033]">Surel Resmi</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pengiriman surat kemitraan resmi, proposal kerjasama, dan siaran pers media.
                </p>
              </div>
              <a
                href="mailto:halo@oemahcherbondinklusi.org"
                className="text-xs font-black text-[#2563EB] hover:underline truncate"
              >
                halo@oemahcherbondinklusi.org
              </a>
            </div>
          </div>

          {/* 3. INTERACTIVE GOOGLE MAPS & ACCESSIBILITY INFO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Embedded Interactive Google Map (Replaces 'Kirim Pesan' form) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full">
                    Lokasi Sekretariat & Posko Inklusi
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 hidden sm:inline-flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#0F766E]" />
                    Kabupaten Cirebon
                  </span>
                </div>
                <h2 className="text-2xl font-black text-[#172033]">
                  Peta Lokasi Kantor OCI
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Kunjungi kantor sekretariat OCI untuk konsultasi langsung, kegiatan komunitas, maupun permohonan pendampingan tatap muka.
                </p>
              </div>

              {/* Responsive Google Maps Iframe Frame */}
              <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-inner bg-slate-100">
                <iframe
                  title="Peta Lokasi Oemah Cherbon Inklusi"
                  src={GOOGLE_MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Interactive Direction & Copy Address Action Bar */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <a
                    href={GOOGLE_MAPS_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl transition-all shadow-xs hover:scale-102"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Petunjuk Arah Google Maps</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#172033] text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span className="text-[#0F766E] font-black">Alamat Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sekretariat Accessibility & Visit Info Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0F766E] via-[#0d5953] to-[#172033] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#172033] bg-[#F4B942] px-2.5 py-1 rounded-md shadow-xs inline-block">
                  Aksesibilitas Bangunan
                </span>
                <h3 className="text-2xl font-black text-white">
                  Sekretariat Ramah Difabel & Terbuka
                </h3>
                <p className="text-xs sm:text-sm text-teal-100 leading-relaxed">
                  Gedung sekretariat OCI dirancang dengan standar aksesibilitas universal untuk memastikan kenyamanan kunjungan setiap sahabat difabel.
                </p>
              </div>

              {/* Accessibility Feature List */}
              <div className="space-y-3 pt-2 text-xs text-white">
                <div className="flex items-center space-x-3 p-3.5 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/15">
                  <span className="text-xl">♿</span>
                  <div>
                    <div className="font-black text-white">Ram Kursi Roda & Parkir Khusus</div>
                    <div className="text-[11px] text-teal-200">Akses masuk landai tanpa tangga berundak</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3.5 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/15">
                  <span className="text-xl">🚻</span>
                  <div>
                    <div className="font-black text-white">Toilet Aksesibel Khusus</div>
                    <div className="text-[11px] text-teal-200">Dilengkapi pegangan tangan (*grab bars*) & pintu lebar</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3.5 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/15">
                  <span className="text-xl">🤟</span>
                  <div>
                    <div className="font-black text-white">Fasilitator Ramah BISINDO</div>
                    <div className="text-[11px] text-teal-200">Pendampingan komunikasi bahasa isyarat di lokasi</div>
                  </div>
                </div>
              </div>

              {/* Footer Assistance CTA */}
              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <span className="text-teal-200 font-medium text-center sm:text-left">
                  Butuh penjemputan atau pendampingan saat tiba?
                </span>
                <a
                  href="https://wa.me/6282123456789?text=Halo%20OCI,%20saya%20berencana%20berkunjung%20ke%20kantor%20sekretariat%20dan%20membutuhkan%20informasi%20aksesibilitas."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] rounded-xl font-black transition-all shadow-md shrink-0 hover:scale-105"
                >
                  Konfirmasi Kunjungan
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
