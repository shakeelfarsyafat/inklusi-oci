import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Clock,
  ArrowLeft,
  Share2,
  Calendar,
  UserCheck,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: 'Artikel Tidak Ditemukan | OCI' };
  return {
    title: `${article.title} | Pusat Pengetahuan OCI`,
    description: article.summary,
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article) {
    notFound();
  }

  // Related articles
  const related = await prisma.article.findMany({
    where: { slug: { not: slug }, status: 'PUBLISHED' },
    take: 2,
  });

  return (
    <PublicLayout>
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs">
          <Link
            href="/pengetahuan"
            className="inline-flex items-center text-[#0F766E] hover:text-[#0b5953] font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Kembali ke Pusat Pengetahuan
          </Link>
          <span className="text-slate-500 font-medium">Kategori: {article.category}</span>
        </div>
      </div>

      <article className="py-12 bg-[#F8FAF7] min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-3 text-xs">
              <span className="font-black text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-lg">
                {article.category}
              </span>
              <span className="text-slate-400 font-semibold flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-[#2563EB]" />
                {article.readingTime} Menit Baca
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-[#172033] leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              {article.summary}
            </p>

            <div className="flex items-center space-x-3 pt-3 text-xs text-slate-500 border-t border-slate-100">
              <span className="font-bold text-[#172033]">Penulis: {article.author}</span>
              <span>•</span>
              <span>
                {new Date(article.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl aspect-16/9 bg-slate-100">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4 text-[#172033]">
            {article.content.split('\n\n').map((para, i) => (
              <p key={i} className="leading-relaxed text-slate-700">{para}</p>
            ))}
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="pt-8 border-t border-slate-200/80 space-y-4">
              <h3 className="text-lg font-black text-[#172033]">Artikel Edukasi Terkait</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/pengetahuan/${rel.slug}`}
                    className="p-5 bg-[#FFFFFF] hover:border-[#0F766E] rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all group"
                  >
                    <span className="text-[10px] font-black text-[#0F766E] uppercase">{rel.category}</span>
                    <h4 className="text-sm font-bold text-[#172033] group-hover:text-[#0F766E] transition-colors leading-snug mt-1">{rel.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </PublicLayout>
  );
}
