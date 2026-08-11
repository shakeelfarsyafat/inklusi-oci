import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Oemah Cherbon Inklusi (OCI)',
    short_name: 'OCI Cirebon',
    description:
      'Platform Gerakan Disabilitas & Inklusi Terpadu di Kabupaten Cirebon. Advokasi, Pendampingan, UMKM Difabel, dan Peta Aksesibilitas.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0F766E',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
