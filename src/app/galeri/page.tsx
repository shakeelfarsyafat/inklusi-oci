import React from 'react';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Calendar,
  MapPin,
  Camera,
  Sparkles,
} from 'lucide-react';
import { GalleryViewer } from './GalleryViewer';

export const revalidate = 0;

export const metadata = {
  title: 'Galeri Dokumentasi | Oemah Cherbon Inklusi',
  description: 'Dokumentasi foto dan rekam jejak kegiatan inklusi, pelatihan, dan advokasi OCI di Cirebon.',
};

export default async function GaleriPage() {
  const albums = await prisma.galleryAlbum.findMany({
    include: { items: true },
    orderBy: { date: 'desc' },
  });

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH AMBIENT ANIMATION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F4B942] text-xs font-black tracking-wider uppercase shadow-md animate-float">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Dokumentasi & Visual</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Galeri Rekam Jejak <span className="text-[#F4B942] underline decoration-[#2563EB]/50 underline-offset-8">OCI</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Momen inspiratif, kebersamaan, dan dinamika kegiatan pemberdayaan difabel di Kabupaten Cirebon.
          </p>
        </div>
      </section>

      {/* 2. GALLERY VIEWER */}
      <section className="py-16 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryViewer albums={albums} />
        </div>
      </section>
    </PublicLayout>
  );
}
