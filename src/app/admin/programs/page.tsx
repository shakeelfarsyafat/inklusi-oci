import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import { ProgramManagerClient } from './ProgramManagerClient';

export const revalidate = 0;

export default async function AdminProgramsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'PROGRAM')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Peran Anda ({user.role}) tidak memiliki izin untuk mengelola modul Program.</p>
      </div>
    );
  }

  const programs = await prisma.program.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Manajemen Program Inklusi</h1>
        <p className="text-xs text-slate-500">Kelola katalog program, target capaian, dan penerima manfaat</p>
      </div>

      <ProgramManagerClient initialPrograms={programs} />
    </div>
  );
}
