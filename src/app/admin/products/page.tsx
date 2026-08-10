import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { canAccessModule } from '@/lib/rbac';
import { ProductManagerClient } from './ProductManagerClient';

export const revalidate = 0;

export default async function AdminProductsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  if (!canAccessModule(user.role, 'EMPOWERMENT')) {
    return (
      <div className="p-12 bg-white rounded-3xl border border-red-200 text-center space-y-2">
        <h2 className="text-lg font-bold text-red-700">Akses Ditolak</h2>
        <p className="text-xs text-slate-500">Peran Anda ({user.role}) tidak memiliki izin untuk mengelola modul UMKM.</p>
      </div>
    );
  }

  const [products, entrepreneurs] = await Promise.all([
    prisma.product.findMany({
      include: { entrepreneur: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.entrepreneur.findMany({
      orderBy: { name: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Manajemen Karya & UMKM</h1>
        <p className="text-xs text-slate-500">Kelola produk wirausaha difabel dan kontak WhatsApp pemesanan</p>
      </div>

      <ProductManagerClient initialProducts={products} entrepreneurs={entrepreneurs} />
    </div>
  );
}
