import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import {
  History,
  ShieldAlert,
  UserCheck,
  Calendar,
  Clock,
} from 'lucide-react';

export const revalidate = 0;

export default async function AdminAuditLogsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'SYSTEM')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Hanya Super Admin yang memiliki izin melihat Audit Log sistem.</p>
      </div>
    );
  }

  const logs = await prisma.auditLog.findMany({
    take: 50,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Audit Log & Rekam Jejak Sistem</h1>
        <p className="text-xs text-slate-500">Pencatatan otomatis seluruh aktivitas autentikasi, modifikasi data, dan perubahan status</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Waktu</th>
                <th className="p-4">Pengguna & Peran</th>
                <th className="p-4">Aksi</th>
                <th className="p-4">Modul</th>
                <th className="p-4">Deskripsi Aktivitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 whitespace-nowrap text-slate-500">
                    <div className="font-mono text-slate-900 font-semibold">
                      {new Date(log.createdAt).toLocaleTimeString('id-ID')}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {new Date(log.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900">{log.userName || 'Sistem'}</div>
                    <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-1.5 py-0.5 rounded">
                      {log.userRole || 'SYSTEM'}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-mono font-bold text-[10px]">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap font-semibold text-slate-600">
                    {log.module}
                  </td>
                  <td className="p-4 max-w-md">
                    <p className="text-slate-800 leading-relaxed">{log.description}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
