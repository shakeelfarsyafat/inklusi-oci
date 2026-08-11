import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { ProductManagerClient } from './ProductManagerClient';

export const revalidate = 0;

export default async function AdminProductsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#172033]">Manajemen Karya & Produk UMKM</h1>
        <p className="text-xs text-slate-500">Kelola katalog etalase produk karya wirausaha difabel dan nomor WhatsApp pemesanan</p>
      </div>

      <ProductManagerClient initialProducts={products} />
    </div>
  );
}
