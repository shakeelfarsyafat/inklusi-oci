import React from 'react';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { GalleryManagerClient } from './GalleryManagerClient';

export const revalidate = 0;

export default async function AdminGalleryPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');

  const [albums, rawSettings] = await Promise.all([
    prisma.galleryAlbum.findMany({
      include: { items: true },
      orderBy: { date: 'desc' },
    }),
    prisma.organizationSetting.findMany({
      where: {
        key: {
          in: [
            'hero_image_url',
            'hero_image_badge',
            'hero_image_title',
            'hero_image_alt',
            'hero_focus_badge',
            'hero_focus_title',
          ],
        },
      },
    }),
  ]);

  const settingsMap = Object.fromEntries(rawSettings.map((s) => [s.key, s.value]));

  const heroSettings = {
    imageUrl:
      settingsMap['hero_image_url'] ||
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop&q=80',
    badge: settingsMap['hero_image_badge'] || 'Kemandirian & Karya',
    title:
      settingsMap['hero_image_title'] ||
      'Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon',
    alt:
      settingsMap['hero_image_alt'] ||
      'Karya pembatik disabilitas di Cirebon yang sedang memproses motif batik Mega Mendung',
    focusBadge: settingsMap['hero_focus_badge'] || 'Fokus Gerakan',
    focusTitle: settingsMap['hero_focus_title'] || 'Hak Asasi & Kesetaraan',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#172033]">Galeri & Pengaturan Visual Hero</h1>
        <p className="text-xs text-slate-500">
          Kelola foto dokumentasi kegiatan OCI serta atur gambar tampilan utama (Hero Showcase) di halaman Beranda.
        </p>
      </div>

      <GalleryManagerClient initialAlbums={albums} initialHeroSettings={heroSettings} />
    </div>
  );
}
