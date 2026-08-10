import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-teal-50 text-teal-800 flex items-center justify-center mx-auto text-3xl font-black">
            404
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-slate-900">Halaman Tidak Ditemukan</h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Mohon maaf, halaman yang Anda cari tidak tersedia atau tautan telah dipindahkan.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </Link>
            <Link
              href="/program"
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
            >
              Lihat Program OCI
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
