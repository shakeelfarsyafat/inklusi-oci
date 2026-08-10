import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { SettingsManagerClient } from './SettingsManagerClient';

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  const settings = await prisma.organizationSetting.findMany({
    orderBy: { key: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#172033]">Pengaturan Umum Organisasi</h1>
        <p className="text-xs text-slate-500">Sesuaikan identitas, kontak hotline, alamat kantor, dan angka statistik beranda</p>
      </div>

      <SettingsManagerClient initialSettings={settings} />
    </div>
  );
}
