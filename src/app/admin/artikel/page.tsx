import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import { ArticleManagerClient } from './ArticleManagerClient';

export const revalidate = 0;

export default async function AdminArticlesPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'CONTENT')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Peran Anda ({user.role}) tidak memiliki izin untuk mengelola modul Artikel.</p>
      </div>
    );
  }

  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Pusat Pengetahuan & Artikel Edukasi</h1>
        <p className="text-xs text-slate-500">Kelola artikel wawasan, panduan aksesibilitas, dan materi literasi inklusi</p>
      </div>

      <ArticleManagerClient initialArticles={articles} />
    </div>
  );
}
