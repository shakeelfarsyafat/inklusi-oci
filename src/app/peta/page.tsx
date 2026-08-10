import React from 'react';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { InclusionMap } from '@/components/map/InclusionMap';
import {
  MapPin,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Peta Inklusi Cirebon | Oemah Cherbon Inklusi',
  description: 'Direktori dan peta interaktif lokasi fasilitas publik yang ramah disabilitas di Kabupaten dan Kota Cirebon.',
};

export default async function PetaInklusiPage() {
  const places = await prisma.inclusionPlace.findMany({
    orderBy: { category: 'asc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Aksesibilitas Wilayah
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Peta Inklusi Kabupaten Cirebon
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Direktori fasilitas kesehatan, kantor pemerintah, sekolah inklusi, ruang publik, dan UMKM yang terverifikasi ramah bagi pengguna kursi roda, tunanetra, dan tunarungu.
          </p>
        </div>
      </section>

      {/* Main Interactive Map Section */}
      <section className="py-12 bg-slate-50 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <InclusionMap places={places} />

          {/* Verification Notice */}
          <div className="p-6 bg-white rounded-3xl border border-slate-200 text-xs text-slate-600 space-y-2">
            <div className="font-bold text-slate-900 flex items-center text-sm">
              <ShieldCheck className="w-4 h-4 mr-2 text-teal-700" />
              Tentang Verifikasi Fasilitas:
            </div>
            <p className="leading-relaxed">
              Data aksesibilitas dikumpulkan melalui audit partisipatif oleh Tim Advokasi OCI bersama komunitas penyandang disabilitas di Cirebon. Jika Anda menemukan perubahan kondisi fasilitas di lapangan atau ingin mendaftarkan lokasi baru, silakan gunakan formulir pada menu <strong>Sampaikan Aspirasi</strong>.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
