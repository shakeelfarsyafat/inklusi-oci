import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';

export const metadata = {
  title: 'Syarat & Ketentuan | Oemah Cherbon Inklusi',
  description: 'Syarat dan ketentuan penggunaan platform digital Oemah Cherbon Inklusi.',
};

export default function TermsPage() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Ketentuan Layanan
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Syarat & Ketentuan Penggunaan
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Pedoman penggunaan layanan publik, formulir aspirasi, etalase karya UMKM, dan platform OCI.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Ketentuan Umum</h2>
            <p>
              Platform ini dikelola oleh Oemah Cherbon Inklusi untuk tujuan edukasi, advokasi, kemandirian ekonomi, dan layanan pendampingan sosial bagi masyarakat Kabupaten Cirebon dan sekitarnya.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Penyampaian Aspirasi & Laporan</h2>
            <p>
              Pengguna diharapkan menyampaikan informasi yang akurat dan bertanggung jawab tanpa mengandung unsur ujaran kebencian, fitnah, atau informasi palsu.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Transaksi Karya UMKM</h2>
            <p>
              OCI menyediakan ruang etalase digital untuk mempromosikan karya wirausaha difabel. Transaksi pemesanan dan pengiriman dilakukan langsung antara pembeli dan pelaku usaha melalui saluran komunikasi yang tertera.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
