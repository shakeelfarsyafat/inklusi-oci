import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  MapPin,
  Calendar,
  Users,
  Award,
  Heart,
  ArrowLeft,
  Share2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = await prisma.program.findUnique({ where: { slug } });
  if (!program) return { title: 'Program Tidak Ditemukan | OCI' };
  return {
    title: `${program.title} | Oemah Cherbon Inklusi`,
    description: program.summary,
  };
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = await prisma.program.findUnique({
    where: { slug },
  });

  if (!program) {
    notFound();
  }

  const percent =
    program.targetBeneficiaries > 0
      ? Math.min(100, Math.round((program.currentBeneficiaries / program.targetBeneficiaries) * 100))
      : 100;

  return (
    <PublicLayout>
      {/* Top Navigation Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs">
          <Link
            href="/program"
            className="inline-flex items-center text-[#0F766E] hover:text-[#0b5953] font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Kembali ke Katalog Program
          </Link>
          <span className="text-slate-500 font-medium">Kategori: {program.category}</span>
        </div>
      </div>

      <article className="py-12 bg-[#F8FAF7] min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header Area */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-lg">
                {program.category}
              </span>
              <span className="text-xs font-bold text-[#172033] bg-slate-100 px-3 py-1 rounded-lg">
                Periode: {program.period}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-[#172033] leading-tight">
              {program.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              {program.summary}
            </p>
          </div>

          {/* Featured Image Frame */}
          <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-16/9 bg-slate-100">
            <img
              src={program.coverImage}
              alt={program.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quick Metrics Bar */}
          <div className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-bold uppercase">Wilayah Kerja:</div>
                <div className="text-sm font-black text-[#172033]">{program.location}</div>
              </div>
            </div>

            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-bold uppercase">Penerima Manfaat:</div>
                <div className="text-sm font-black text-[#172033]">
                  {program.currentBeneficiaries} / {program.targetBeneficiaries} Sasaran ({percent}%)
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-bold uppercase">Status Program:</div>
                <div className="text-sm font-black text-[#172033]">
                  {program.status === 'ACTIVE' ? 'Aktif Berjalan' : 'Selesai'}
                </div>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs space-y-6 text-[#172033] text-sm sm:text-base leading-relaxed">
            <h2 className="text-xl font-black text-[#172033]">Deskripsi & Pendekatan Program</h2>
            <p className="text-slate-700">{program.description}</p>

            {program.achievements && (
              <div className="p-6 rounded-2xl bg-[#0F766E]/10 border border-[#0F766E]/20 space-y-2">
                <h3 className="text-base font-black text-[#0F766E] flex items-center">
                  <Award className="w-5 h-5 mr-2 text-[#0F766E]" />
                  Capaian & Hasil Nyata:
                </h3>
                <p className="text-sm text-[#172033] font-medium leading-relaxed">{program.achievements}</p>
              </div>
            )}
          </div>

          {/* Call to Action Support */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0F766E] to-[#172033] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-black text-white">Ingin Mendukung Program Ini?</h3>
              <p className="text-xs text-teal-100">Anda dapat berkontribusi sebagai relawan fasilitator atau donatur alat bantu.</p>
            </div>
            <div className="flex items-center space-x-3 w-full sm:w-auto shrink-0">
              <Link
                href="/donasi"
                className="w-full sm:w-auto px-6 py-3 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] text-xs font-black rounded-xl shadow-md transition-all text-center hover:scale-105"
              >
                Salurkan Donasi
              </Link>
              <Link
                href="/kolaborasi"
                className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/20 transition-all text-center"
              >
                Kemitraan Lembaga
              </Link>
            </div>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}
