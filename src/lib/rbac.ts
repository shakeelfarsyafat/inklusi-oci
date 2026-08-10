import { UserRole } from './types';

export type AppPermissionModule =
  | 'DASHBOARD'
  | 'CONTENT'       // Berita, Artikel, Halaman, Banner
  | 'PROGRAM'       // Program & Kegiatan
  | 'EMPOWERMENT'   // Produk & Pelaku Usaha UMKM
  | 'ADVOCACY'      // Aspirasi, Pendampingan, Regulasi
  | 'PARTICIPATION' // Relawan, Kemitraan
  | 'FINANCE'       // Donasi, Transparansi Keuangan
  | 'MEDIA'         // Galeri & Dokumentasi
  | 'SYSTEM';       // Users, Audit Logs, Settings

export const ROLE_LABELS: Record<UserRole, { title: string; badgeColor: string; description: string }> = {
  ADMIN: {
    title: 'Administrator OCI',
    badgeColor: 'bg-teal-100 text-[#0F766E] border-teal-200',
    description: 'Akses penuh untuk mengelola seluruh konten, program, UMKM, advokasi, relawan, dan tata kelola sistem.',
  },
};

export function canAccessModule(role: UserRole, module: AppPermissionModule): boolean {
  // Single Admin role manages everything seamlessly
  return true;
}

export function isReadOnlyRole(role: UserRole): boolean {
  return false;
}
