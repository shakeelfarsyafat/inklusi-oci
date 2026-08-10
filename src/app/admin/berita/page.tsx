import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import { NewsManagerClient } from './NewsManagerClient';

export const revalidate = 0;

export default async function AdminNewsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'CONTENT')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Peran Anda ({user.role}) tidak memiliki izin untuk mengelola modul Konten & Berita.</p>
      </div>
    );
  }

  const newsList = await prisma.news.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Manajemen Berita & Publikasi</h1>
          <p className="text-xs text-slate-500">Kelola warta kegiatan, siaran pers, dan publikasi OCI</p>
        </div>
      </div>

      <NewsManagerClient initialNews={newsList} />
    </div>
  );
}
