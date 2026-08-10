import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import { VolunteerManagerClient } from './VolunteerManagerClient';

export const revalidate = 0;

export default async function AdminVolunteersPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'PARTICIPATION')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Peran Anda ({user.role}) tidak memiliki izin untuk mengelola modul Relawan.</p>
      </div>
    );
  }

  const volunteers = await prisma.volunteerApplication.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Manajemen Relawan Inklusi</h1>
        <p className="text-xs text-slate-500">Verifikasi berkas calon relawan, penempatan minat, dan status keaktifan</p>
      </div>

      <VolunteerManagerClient initialVolunteers={volunteers} />
    </div>
  );
}
