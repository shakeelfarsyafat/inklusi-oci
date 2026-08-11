import React from 'react';

export function StructuredData() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['NGO', 'Organization'],
    '@id': 'https://inklusi-oci.vercel.app/#organization',
    name: 'Oemah Cherbon Inklusi',
    alternateName: ['OCI', 'OCI Cirebon', 'Oemah Cherbon Inklusi Foundation'],
    url: 'https://inklusi-oci.vercel.app',
    logo: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1200',
    description:
      'Oemah Cherbon Inklusi (OCI) adalah platform digital dan organisasi advokasi sosial terdepan di Kabupaten Cirebon yang bergerak dalam pemenuhan hak, pemberdayaan ekonomi UMKM difabel, pendampingan kasus hukum & sosial, serta penyediaan fasilitas aksesibilitas ramah disabilitas.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kabupaten Cirebon',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+6281234567890',
        contactType: 'customer support',
        areaServed: 'ID',
        availableLanguage: ['id', 'Indonesian'],
      },
    ],
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Kabupaten Cirebon, Kota Cirebon, Wilayah III Cirebon, Jawa Barat',
    },
    knowsAbout: [
      'Penyandang Disabilitas Cirebon',
      'Hak Asasi Disabilitas',
      'Aksesibilitas Fasilitas Publik',
      'Pemberdayaan UMKM Difabel',
      'Advokasi Kebijakan Inklusif',
      'Pendampingan Difabel Cirebon',
    ],
    sameAs: [
      'https://instagram.com/oemahcherboninklusi',
      'https://facebook.com/oemahcherboninklusi',
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://inklusi-oci.vercel.app/#website',
    name: 'Oemah Cherbon Inklusi (OCI)',
    alternateName: 'OCI Cirebon',
    url: 'https://inklusi-oci.vercel.app',
    inLanguage: 'id-ID',
    description:
      'Portal resmi gerakan inklusi, advokasi disabilitas, katalog produk karya UMKM difabel, peta fasilitas ramah difabel, serta warta terkini di Cirebon.',
    publisher: {
      '@id': 'https://inklusi-oci.vercel.app/#organization',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://inklusi-oci.vercel.app/program?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CommunityService',
    name: 'Layanan Pengaduan Aspirasi & Pendampingan Disabilitas Cirebon',
    provider: {
      '@id': 'https://inklusi-oci.vercel.app/#organization',
    },
    serviceType: 'Advokasi Hukum, Sosial, dan Aksesibilitas Difabel',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Kabupaten Cirebon',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://inklusi-oci.vercel.app/layanan/aspirasi',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
