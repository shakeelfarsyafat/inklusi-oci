import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { ROLE_LABELS } from '@/lib/rbac';
import { AdminDashboardCharts } from './AdminDashboardCharts';
import {
  Calendar,
  ShoppingBag,
  HeartHandshake,
  Users,
  FileText,
  ShieldCheck,
  TrendingUp,
  Newspaper,
  BookOpen,
  Camera,
  ArrowRight,
  PlusCircle,
  Sparkles,
  Settings,
} from 'lucide-react';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/admin/login');
  }

  // Aggregate stats
  const [
    totalPrograms,
    totalNews,
    totalArticles,
    totalProducts,
    totalAlbums,
    totalAspirasi,
    totalAssistance,
    totalVolunteers,
    rawPrograms,
    rawAspirasi,
    rawAssistance,
    rawProducts,
  ] = await Promise.all([
    prisma.program.count(),
    prisma.news.count({ where: { status: 'PUBLISHED' } }),
    prisma.article.count({ where: { status: 'PUBLISHED' } }),
    prisma.product.count({ where: { isAvailable: true } }),
    prisma.galleryAlbum.count(),
    prisma.advocacyReport.count(),
    prisma.assistanceRequest.count(),
    prisma.volunteerApplication.count(),
    prisma.program.findMany({ select: { category: true } }),
    prisma.advocacyReport.findMany({ select: { status: true } }),
    prisma.assistanceRequest.findMany({ select: { status: true } }),
    prisma.product.findMany({ select: { category: true } }),
  ]);

  // Aggregate program categories
  const programCatMap: Record<string, number> = {};
  rawPrograms.forEach((p) => {
    programCatMap[p.category] = (programCatMap[p.category] || 0) + 1;
  });
  const programsByCategory = Object.entries(programCatMap).map(([name, count]) => ({ name, count }));

  // Aggregate aspirasi status
  const aspirasiStatusMap: Record<string, number> = {
    Diterima: 0,
    Diverifikasi: 0,
    'Dalam Proses': 0,
    Selesai: 0,
  };
  rawAspirasi.forEach((a) => {
    if (a.status === 'RECEIVED') aspirasiStatusMap['Diterima']++;
    else if (a.status === 'VERIFIED') aspirasiStatusMap['Diverifikasi']++;
    else if (a.status === 'IN_PROGRESS') aspirasiStatusMap['Dalam Proses']++;
    else if (a.status === 'RESOLVED') aspirasiStatusMap['Selesai']++;
  });
  const aspirasiByStatus = Object.entries(aspirasiStatusMap).map(([name, count]) => ({ name, count }));

  // Aggregate assistance status
  const assistanceStatusMap: Record<string, number> = {
    Diajukan: 0,
    Diproses: 0,
    Pendampingan: 0,
    Selesai: 0,
  };
  rawAssistance.forEach((as) => {
    if (as.status === 'SUBMITTED') assistanceStatusMap['Diajukan']++;
    else if (as.status === 'PROCESSING' || as.status === 'VERIFIED') assistanceStatusMap['Diproses']++;
    else if (as.status === 'ASSISTING') assistanceStatusMap['Pendampingan']++;
    else if (as.status === 'COMPLETED') assistanceStatusMap['Selesai']++;
  });
  const assistanceByStatus = Object.entries(assistanceStatusMap).map(([name, count]) => ({ name, count }));

  // Aggregate UMKM category
  const umkmCatMap: Record<string, number> = {};
  rawProducts.forEach((pr) => {
    umkmCatMap[pr.category] = (umkmCatMap[pr.category] || 0) + 1;
  });
  const umkmByCategory = Object.entries(umkmCatMap).map(([name, count]) => ({ name, count }));

  const roleInfo = ROLE_LABELS.ADMIN;

  return (
    <div className="space-y-8">
      {/* 1. Top Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0F766E] to-[#172033] p-8 sm:p-10 rounded-3xl text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-[#F4B942] text-xs font-black uppercase tracking-wider border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pusat Kendali Administrasi</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Selamat Datang, {user.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
            Kelola konten publikasi, katalog program inklusi, produk karya UMKM disabilitas, aspirasi publik, dan data relawan dalam satu platform terintegrasi.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 transition-all text-center"
          >
            Lihat Website Utama ➔
          </Link>
          <Link
            href="/admin/settings"
            className="px-5 py-2.5 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] font-black text-xs rounded-xl shadow-md transition-all text-center flex items-center space-x-1"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Pengaturan</span>
          </Link>
        </div>
      </div>

      {/* 2. Key Metrics Grid (6 Summary Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Programs */}
        <Link
          href="/admin/programs"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center font-bold">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-[#0F766E] transition-colors">{totalPrograms}</div>
            <div className="text-[11px] font-bold text-slate-500">Program Inklusi</div>
          </div>
        </Link>

        {/* News */}
        <Link
          href="/admin/berita"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-bold">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-[#2563EB] transition-colors">{totalNews}</div>
            <div className="text-[11px] font-bold text-slate-500">Berita Terbit</div>
          </div>
        </Link>

        {/* Articles */}
        <Link
          href="/admin/artikel"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-purple-700 transition-colors">{totalArticles}</div>
            <div className="text-[11px] font-bold text-slate-500">Artikel Pengetahuan</div>
          </div>
        </Link>

        {/* Products */}
        <Link
          href="/admin/products"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-[#8a5704] transition-colors">{totalProducts}</div>
            <div className="text-[11px] font-bold text-slate-500">Produk UMKM</div>
          </div>
        </Link>

        {/* Aspirasi */}
        <Link
          href="/admin/aspirasi"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-[#0F766E] transition-colors">{totalAspirasi}</div>
            <div className="text-[11px] font-bold text-slate-500">Aspirasi Masuk</div>
          </div>
        </Link>

        {/* Pendampingan */}
        <Link
          href="/admin/pendampingan"
          className="p-5 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-bold">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-black text-[#172033] group-hover:text-[#2563EB] transition-colors">{totalAssistance}</div>
            <div className="text-[11px] font-bold text-slate-500">Pendampingan</div>
          </div>
        </Link>
      </div>

      {/* 3. Interactive Analytics Charts */}
      <AdminDashboardCharts
        programsByCategory={programsByCategory}
        aspirasiByStatus={aspirasiByStatus}
        assistanceByStatus={assistanceByStatus}
        umkmByCategory={umkmByCategory}
      />

      {/* 4. Quick Action Management Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-[#172033]">Akses Cepat Pengelolaan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/admin/berita"
            className="p-6 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                <Newspaper className="w-5 h-5" />
              </div>
              <PlusCircle className="w-5 h-5 text-slate-300 group-hover:text-[#0F766E] transition-colors" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#172033] group-hover:text-[#0F766E] transition-colors">
                Kelola & Tambah Berita
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Publikasikan artikel warta kegiatan dan siaran pers resmi OCI.
              </p>
            </div>
          </Link>

          <Link
            href="/admin/artikel"
            className="p-6 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <PlusCircle className="w-5 h-5 text-slate-300 group-hover:text-purple-700 transition-colors" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#172033] group-hover:text-purple-700 transition-colors">
                Kelola Artikel Edukasi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tulis panduan etika berinteraksi, regulasi, dan materi literasi inklusi.
              </p>
            </div>
          </Link>

          <Link
            href="/admin/programs"
            className="p-6 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <PlusCircle className="w-5 h-5 text-slate-300 group-hover:text-[#8a5704] transition-colors" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#172033] group-hover:text-[#8a5704] transition-colors">
                Kelola Program Inklusi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Perbarui target sasaran penerima manfaat dan dokumentasi kegiatan.
              </p>
            </div>
          </Link>

          <Link
            href="/admin/galeri"
            className="p-6 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <PlusCircle className="w-5 h-5 text-slate-300 group-hover:text-[#0F766E] transition-colors" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#172033] group-hover:text-[#0F766E] transition-colors">
                Galeri & Visual Hero
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Ubah gambar utama Hero Beranda dan kelola album dokumentasi kegiatan ({totalAlbums} Album).
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
