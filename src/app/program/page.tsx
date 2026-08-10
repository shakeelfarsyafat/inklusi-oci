import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  MapPin,
  Users,
  Calendar,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Katalog Program | Oemah Cherbon Inklusi',
  description: 'Program pemberdayaan, pendampingan, edukasi, dan advokasi disabilitas di Kabupaten Cirebon.',
};

const CATEGORIES = [
  'Semua Kategori',
  'Pemberdayaan Ekonomi',
  'Pendampingan',
  'Edukasi',
  'Advokasi',
  'Inklusi Sosial',
  'Kegiatan Masyarakat',
];

export default async function ProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const resolvedParams = await searchParams;
  const selectedCategory = resolvedParams?.category || 'Semua Kategori';
  const searchQuery = resolvedParams?.search || '';

  const whereClause: any = {};
  if (selectedCategory !== 'Semua Kategori') {
    whereClause.category = selectedCategory;
  }
  if (searchQuery) {
    whereClause.OR = [
      { title: { contains: searchQuery } },
      { summary: { contains: searchQuery } },
    ];
  }

  const programs = await prisma.program.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH VIBRANT ANIMATION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#172033] bg-[#F4B942] px-3.5 py-1.5 rounded-full shadow-xs">
            Katalog Program
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Program Pemberdayaan & Aksi Nyata
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Inisiatif berkelanjutan OCI untuk mendukung kemandirian, perlindungan hak, dan keterbukaan ruang publik bagi penyandang disabilitas di Kabupaten Cirebon.
          </p>
        </div>
      </section>

      {/* 2. FILTER & PROGRAM LISTING */}
      <section className="py-12 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = (selectedCategory === cat) || (!selectedCategory && cat === 'Semua Kategori');
              return (
                <Link
                  key={cat}
                  href={cat === 'Semua Kategori' ? '/program' : `/program?category=${encodeURIComponent(cat)}`}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/25 scale-105'
                      : 'bg-white border border-slate-200 text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Grid Cards */}
          {programs.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto shadow-xs">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Tidak ada program ditemukan</h3>
              <p className="text-xs text-slate-500">Coba pilih kategori lain atau reset filter pencarian.</p>
              <Link href="/program" className="inline-block text-xs font-bold text-[#0F766E] hover:underline">
                Lihat Semua Program
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program) => {
                const percent =
                  program.targetBeneficiaries > 0
                    ? Math.min(
                        100,
                        Math.round((program.currentBeneficiaries / program.targetBeneficiaries) * 100)
                      )
                    : 100;

                return (
                  <div
                    key={program.id}
                    className="bg-[#FFFFFF] rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={program.coverImage}
                        alt={program.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#0F766E]/90 backdrop-blur-xs text-white text-[11px] font-black px-3 py-1 rounded-lg shadow-xs">
                        {program.category}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-[#0F766E] text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
                        {program.status === 'ACTIVE' ? 'Sedang Berjalan' : 'Selesai'}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <h3 className="text-lg font-black text-[#172033] leading-snug group-hover:text-[#0F766E] transition-colors">
                          {program.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      {/* Progress & Targets with gradient bar */}
                      <div className="space-y-2 pt-3 border-t border-slate-100">
                        <div className="flex justify-between text-xs font-semibold text-slate-600">
                          <span>Penerima Manfaat:</span>
                          <span className="text-[#0F766E] font-black">
                            {program.currentBeneficiaries} / {program.targetBeneficiaries} Orang ({percent}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-[#0F766E] via-[#2563EB] to-[#F4B942] h-full rounded-full transition-all duration-700"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>

                      {/* Footer Info */}
                      <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center font-medium">
                          <MapPin className="w-3.5 h-3.5 mr-1 text-[#0F766E] shrink-0" />
                          {program.location}
                        </span>
                        <Link
                          href={`/program/${program.slug}`}
                          className="font-black text-[#0F766E] hover:text-[#0b5953] flex items-center group-hover:translate-x-0.5 transition-transform"
                        >
                          Detail Program <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
