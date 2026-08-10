import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { ShieldCheck, Lock } from 'lucide-react';

export const metadata = {
  title: 'Kebijakan Privasi | Oemah Cherbon Inklusi',
  description: 'Kebijakan perlindungan data pribadi dan kerahasiaan kasus advokasi Oemah Cherbon Inklusi.',
};

export default function PrivacyPage() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Perlindungan Data
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Kebijakan Privasi & Kerahasiaan
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Komitmen kami untuk melindungi data pribadi masyarakat, penyandang disabilitas, donatur, dan relawan OCI.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-slate-700 leading-relaxed">
          <div className="p-6 bg-teal-50 rounded-2xl border border-teal-200 flex items-start space-x-3 text-teal-950">
            <Lock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-sm">Prinsip Privacy by Design</span>
              <p className="text-xs text-teal-900 mt-1">
                Data penyandang disabilitas, laporan kasus advokasi, dan permohonan pendampingan dianggap sebagai data privat rahasia.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Data yang Kami Kumpulkan</h2>
            <p>
              Kami hanya mengumpulkan data yang diberikan secara sukarela melalui formulir pendaftaran relawan, usulan kemitraan, permohonan pendampingan, serta penyampaian aspirasi publik (seperti nama, nomor kontak WhatsApp, dan deskripsi kebutuhan).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Penggunaan & Pembatasan Akses</h2>
            <p>
              Data hanya digunakan untuk verifikasi kasus, koordinasi program, dan komunikasi pendampingan. Akses data dibatasi ketat menggunakan Role-Based Access Control (RBAC) hanya bagi petugas advokasi berwenang.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Hak Pengguna</h2>
            <p>
              Pengguna berhak meminta pembaharuan data, penghapusan riwayat laporan, atau penarikan persetujuan komunikasi kapan saja dengan menghubungi kontak sekretariat OCI.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
