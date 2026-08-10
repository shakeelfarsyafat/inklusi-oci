import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Newspaper,
  Calendar,
  Eye,
  ArrowRight,
  Sparkles,
  Tag,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Warta & Berita Inklusi | Oemah Cherbon Inklusi',
  description: 'Kabar kegiatan, siaran pers, liputan advokasi, dan kabar terkini gerakan inklusi di Cirebon.',
};

const CATEGORIES = [
  'Semua Kategori',
  'Kegiatan',
  'Advokasi',
  'Pemberdayaan',
  'Edukasi',
  'Organisasi',
  'Kolaborasi',
];

export default async function BeritaPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const resolvedParams = await searchParams;
  const selectedCategory = resolvedParams?.category || 'Semua Kategori';
  const searchQuery = resolvedParams?.search || '';

  const whereClause: any = { status: 'PUBLISHED' };
  if (selectedCategory !== 'Semua Kategori') {
    whereClause.category = selectedCategory;
  }
  if (searchQuery) {
    whereClause.OR = [
      { title: { contains: searchQuery } },
      { summary: { contains: searchQuery } },
      { content: { contains: searchQuery } },
    ];
  }

  const newsList = await prisma.news.findMany({
    where: whereClause,
    orderBy: { publishedAt: 'desc' },
  });

  const featured = newsList[0];
  const remainingNews = newsList.slice(1);

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH AMBIENT ANIMATION & VIBRANT GRADIENT */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F4B942] text-xs font-black tracking-wider uppercase shadow-md animate-float">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Kabar & Publikasi Terkini</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Warta & Kabar <span className="text-[#F4B942] underline decoration-[#2563EB]/50 underline-offset-8">Gerakan Inklusi</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Ikuti perkembangan aksi advokasi, liputan pelatihan vokasi, kegiatan komunitas difabel, dan siaran pers resmi OCI.
          </p>
        </div>
      </section>

      {/* 2. CATEGORY TABS & NEWS LISTING */}
      <section className="py-12 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = (selectedCategory === cat) || (!selectedCategory && cat === 'Semua Kategori');
              return (
                <Link
                  key={cat}
                  href={cat === 'Semua Kategori' ? '/berita' : `/berita?category=${encodeURIComponent(cat)}`}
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

          {/* Featured Spotlight Card */}
          {featured && selectedCategory === 'Semua Kategori' && !searchQuery && (
            <div className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group">
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto bg-slate-100 overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#0F766E] text-white text-[11px] font-black px-3 py-1 rounded-lg shadow-md">
                  Sorotan Utama
                </div>
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
                    <span className="text-[#0F766E] font-black">{featured.category}</span>
                    <span>•</span>
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {new Date(featured.publishedAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-[#172033] group-hover:text-[#0F766E] transition-colors leading-tight">
                    {featured.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {featured.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center">
                    <Eye className="w-3.5 h-3.5 mr-1 text-[#2563EB]" /> {featured.views} Dilihat
                  </span>
                  <Link
                    href={`/berita/${featured.slug}`}
                    className="inline-flex items-center px-5 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl transition-all shadow-xs group-hover:scale-102"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Grid Other News */}
          {newsList.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto shadow-xs">
              <Newspaper className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-[#172033]">Belum ada berita ditemukan</h3>
              <p className="text-xs text-slate-500">Coba pilih kategori lain atau reset kata kunci pencarian.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(selectedCategory === 'Semua Kategori' && !searchQuery ? remainingNews : newsList).map((news) => (
                <div
                  key={news.id}
                  className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={news.coverImage}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#172033]/85 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-0.5 rounded-md">
                      {news.category}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-[#2563EB]" />
                        <span>
                          {new Date(news.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      <h3 className="text-base font-black text-[#172033] leading-snug group-hover:text-[#0F766E] transition-colors line-clamp-2">
                        {news.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {news.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400 text-[11px] flex items-center">
                        <Eye className="w-3 h-3 mr-1 text-[#2563EB]" /> {news.views}
                      </span>
                      <Link
                        href={`/berita/${news.slug}`}
                        className="font-black text-[#0F766E] hover:text-[#0b5953] flex items-center group-hover:translate-x-0.5 transition-transform"
                      >
                        Baca <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
