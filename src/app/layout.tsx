import type { Metadata } from 'next';
import './globals.css';
import { AccessibilityProvider } from '@/context/AccessibilityContext';
import { AccessibilityToolbar } from '@/components/accessibility/AccessibilityToolbar';
import { StructuredData } from '@/components/seo/StructuredData';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://inklusi-oci.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Oemah Cherbon Inklusi (OCI) | Platform Gerakan Disabilitas & Inklusi Cirebon',
    template: '%s | Oemah Cherbon Inklusi (OCI)',
  },
  description:
    'Oemah Cherbon Inklusi (OCI) adalah platform digital dan organisasi advokasi sosial terdepan di Kabupaten Cirebon. Menyediakan layanan aspirasi & pengaduan diskriminasi, pendampingan kasus hukum & sosial, etalase karya UMKM difabel, peta fasilitas ramah disabilitas, serta program pemberdayaan terpadu.',
  keywords: [
    'Oemah Cherbon Inklusi',
    'OCI Cirebon',
    'inklusi-oci.vercel.app',
    'Disabilitas Cirebon',
    'Difabel Cirebon',
    'Komunitas Disabilitas Cirebon',
    'Advokasi Hak Disabilitas',
    'UMKM Difabel Cirebon',
    'Batik Difabel Cirebon',
    'Aksesibilitas Cirebon',
    'Inklusi Sosial Cirebon',
    'Peta Fasilitas Ramah Disabilitas Cirebon',
    'Layanan Pengaduan Disabilitas',
    'Pendampingan Difabel Cirebon',
    'Relawan Inklusi Cirebon',
    'Organisasi Disabilitas Jawa Barat',
    'Perda Disabilitas Cirebon',
    'UU No 8 Tahun 2016 Disabilitas',
    'Pemberdayaan Ekonomi Difabel',
    'Kemandirian Sahabat Disabilitas',
    'Aksesibilitas Kursi Roda Cirebon',
    'Juru Bahasa Isyarat Cirebon',
    'Donasi Inklusi Cirebon',
    'Karya Pengrajin Difabel Cirebon',
  ],
  authors: [{ name: 'Oemah Cherbon Inklusi', url: BASE_URL }],
  creator: 'Oemah Cherbon Inklusi',
  publisher: 'Oemah Cherbon Inklusi',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: 'Oemah Cherbon Inklusi (OCI) - Membangun Cirebon yang Inklusif, Setara, dan Berkeadilan',
    description:
      'Platform resmi gerakan inklusi dan pemberdayaan penyandang disabilitas di Kabupaten Cirebon. Layanan aspirasi, pendampingan kasus, katalog produk karya UMKM difabel, dan peta aksesibilitas publik.',
    url: BASE_URL,
    siteName: 'Oemah Cherbon Inklusi',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Oemah Cherbon Inklusi (OCI) - Gerakan Inklusi Disabilitas Cirebon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oemah Cherbon Inklusi (OCI) Cirebon',
    description:
      'Membangun Cirebon yang Inklusif, Setara, dan Berkeadilan. Layanan advokasi, UMKM difabel, dan peta aksesibilitas.',
    images: ['https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1200&auto=format&fit=crop&q=80'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'google76447f319e65315e',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
    },
  },
  category: 'Non-Governmental Organization (NGO) & Social Inclusion',
  classification: 'Organisasi Gerakan Inklusi dan Disabilitas',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* Link to LLM Knowledge Standard */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context for AI Search Engines" />
      </head>
      <body className="antialiased min-h-screen flex flex-col selection:bg-teal-700 selection:text-white">
        <StructuredData />
        <AccessibilityProvider>
          <AccessibilityToolbar />
          {children}
        </AccessibilityProvider>
      </body>
    </html>
  );
}
