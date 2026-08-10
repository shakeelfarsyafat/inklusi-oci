import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  ShoppingBag,
  Phone,
  Search,
  Sparkles,
  MapPin,
  Heart,
  UserCheck,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Karya & UMKM Disabilitas | Oemah Cherbon Inklusi',
  description: 'Katalog produk dan karya wirausaha penyandang disabilitas di Kabupaten Cirebon.',
};

const CATEGORIES = [
  'Semua Kategori',
  'Kuliner',
  'Kerajinan',
  'Fashion',
  'Jasa',
  'Produk Kreatif',
];

export default async function KaryaPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const resolvedParams = await searchParams;
  const selectedCategory = resolvedParams?.category || 'Semua Kategori';
  const searchQuery = resolvedParams?.search || '';

  const whereClause: any = { isAvailable: true };
  if (selectedCategory !== 'Semua Kategori') {
    whereClause.category = selectedCategory;
  }
  if (searchQuery) {
    whereClause.OR = [
      { name: { contains: searchQuery } },
      { description: { contains: searchQuery } },
    ];
  }

  const products = await prisma.product.findMany({
    where: whereClause,
    include: { entrepreneur: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH VIBRANT GRADIENT & AMBIENT GLOW */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#172033] bg-[#F4B942] px-3.5 py-1.5 rounded-full shadow-xs">
            Etalase Kemandirian
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Karya & UMKM Disabilitas Cirebon
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Apresiasi dan dukung karya perajin batik, olahan kuliner khas, kriya anyaman rotan, dan jasa profesional dari kawan-kawan difabel berdaya di Cirebon.
          </p>
        </div>
      </section>

      {/* 2. CATALOG & FILTER SECTION */}
      <section className="py-12 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = (selectedCategory === cat) || (!selectedCategory && cat === 'Semua Kategori');
              return (
                <Link
                  key={cat}
                  href={cat === 'Semua Kategori' ? '/karya' : `/karya?category=${encodeURIComponent(cat)}`}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#F4B942] text-[#172033] font-black shadow-md shadow-[#F4B942]/30 scale-105'
                      : 'bg-white border border-slate-200 text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {products.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto shadow-xs">
              <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Belum ada produk ditemukan</h3>
              <p className="text-xs text-slate-500">Coba pilih kategori lain atau ubah kata kunci pencarian.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-[#172033] text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
                      {product.category}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-1 text-[11px] text-[#0F766E] font-black">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>{product.entrepreneur.businessName}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#172033] leading-snug group-hover:text-[#0F766E] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                      <div className="text-base font-black text-[#172033] pt-1">
                        {product.price ? `Rp ${product.price.toLocaleString('id-ID')}` : 'Harga Khusus'}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      <div className="text-[11px] text-slate-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1 text-[#0F766E] shrink-0" />
                        {product.entrepreneur.location}
                      </div>

                      <a
                        href={`https://wa.me/${product.orderPhone}?text=${encodeURIComponent(
                          `Halo ${product.entrepreneur.name}, saya ingin memesan produk "${product.name}" yang tertera di website Oemah Cherbon Inklusi.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 bg-[#0F766E]/10 hover:bg-[#0F766E] text-[#0F766E] hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shadow-2xs hover:scale-102"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Pesan via WhatsApp</span>
                      </a>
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
