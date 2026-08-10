import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Calendar,
  ArrowLeft,
  Share2,
  Tag,
  Eye,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await prisma.news.findUnique({ where: { slug } });
  if (!news) return { title: 'Berita Tidak Ditemukan | OCI' };
  return {
    title: `${news.title} | Warta OCI`,
    description: news.summary,
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await prisma.news.findUnique({
    where: { slug },
  });

  if (!news) {
    notFound();
  }

  // Increment views
  await prisma.news.update({
    where: { id: news.id },
    data: { views: { increment: 1 } },
  }).catch(() => {});

  const otherNews = await prisma.news.findMany({
    where: { slug: { not: slug }, status: 'PUBLISHED' },
    take: 2,
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <PublicLayout>
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs">
          <Link
            href="/berita"
            className="inline-flex items-center text-[#0F766E] hover:text-[#0b5953] font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Kembali ke Semua Berita
          </Link>
          <span className="text-slate-500 font-medium">Kategori: {news.category}</span>
        </div>
      </div>

      <article className="py-12 bg-[#F8FAF7] min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-lg">
              {news.category}
            </span>

            <h1 className="text-2xl sm:text-4xl font-black text-[#172033] leading-tight">
              {news.title}
            </h1>

            <div className="flex items-center space-x-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
              <span className="font-bold text-[#172033]">Oleh: {news.author}</span>
              <span>•</span>
              <span className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-[#2563EB]" />
                {new Date(news.publishedAt).toLocaleDateString('id-ID', {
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
              src={news.coverImage}
              alt={news.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4 text-[#172033]">
            {news.content.split('\n\n').map((para, i) => (
              <p key={i} className="leading-relaxed text-slate-700">{para}</p>
            ))}
          </div>

          {/* Tags */}
          {news.tags && (
            <div className="p-6 bg-[#FFFFFF] rounded-3xl border border-slate-200 flex items-center space-x-2 text-xs">
              <Tag className="w-4 h-4 text-[#0F766E]" />
              <span className="font-bold text-[#172033]">Topik Terkait:</span>
              <div className="flex flex-wrap gap-1.5">
                {news.tags.split(',').map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-[#0F766E]/10 text-[#0F766E] font-bold">
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Other News */}
          {otherNews.length > 0 && (
            <div className="pt-8 border-t border-slate-200/80 space-y-4">
              <h3 className="text-lg font-black text-[#172033]">Kabar Lainnya</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otherNews.map((on) => (
                  <Link
                    key={on.id}
                    href={`/berita/${on.slug}`}
                    className="p-5 bg-[#FFFFFF] hover:border-[#0F766E] rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all group"
                  >
                    <span className="text-[10px] font-black text-[#0F766E] uppercase">{on.category}</span>
                    <h4 className="text-sm font-bold text-[#172033] group-hover:text-[#0F766E] transition-colors leading-snug mt-1">{on.title}</h4>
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
