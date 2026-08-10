import type { Metadata } from 'next';
import './globals.css';
import { AccessibilityProvider } from '@/context/AccessibilityContext';
import { AccessibilityToolbar } from '@/components/accessibility/AccessibilityToolbar';

export const metadata: Metadata = {
  title: 'Oemah Cherbon Inklusi (OCI) | Platform Digital Inklusi Cirebon',
  description:
    'Oemah Cherbon Inklusi merupakan platform digital dan organisasi yang bergerak dalam pemberdayaan, pendampingan, advokasi, dan pemenuhan hak penyandang disabilitas di Kabupaten Cirebon.',
  keywords: [
    'Oemah Cherbon Inklusi',
    'OCI Cirebon',
    'Disabilitas Cirebon',
    'Inklusi Sosial',
    'Advokasi Hak Disabilitas',
    'UMKM Difabel Cirebon',
    'Aksesibilitas Cirebon',
  ],
  authors: [{ name: 'Oemah Cherbon Inklusi' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Oemah Cherbon Inklusi (OCI) - Membangun Cirebon yang Inklusif',
    description:
      'Bergerak bersama untuk menciptakan ruang yang setara, memberdayakan penyandang disabilitas, dan mendorong terpenuhinya hak setiap warga di Cirebon.',
    url: 'https://oemahcherboninklusi.org',
    siteName: 'Oemah Cherbon Inklusi',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oemah Cherbon Inklusi (OCI)',
    description: 'Membangun Cirebon yang Inklusif, Setara, dan Berkeadilan.',
  },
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
      </head>
      <body className="antialiased min-h-screen flex flex-col selection:bg-teal-700 selection:text-white">
        <AccessibilityProvider>
          <AccessibilityToolbar />
          {children}
        </AccessibilityProvider>
      </body>
    </html>
  );
}
