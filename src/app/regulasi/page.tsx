import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  FileText,
  Download,
  ShieldCheck,
  Search,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Regulasi & Kebijakan | Oemah Cherbon Inklusi',
  description: 'Repositori regulasi, undang-undang, peraturan daerah, dan kebijakan pemenuhan hak disabilitas.',
};

export default async function RegulasiPage() {
  const regulations = await prisma.regulation.findMany({
    orderBy: { year: 'desc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Payung Hukum & Kebijakan
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Regulasi Pemenuhan Hak Disabilitas
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Kumpulan dokumen undang-undang, peraturan pemerintah, dan regulasi daerah Jawa Barat serta Kabupaten Cirebon yang menjamin hak kesetaraan penyandang disabilitas.
          </p>
        </div>
      </section>

      {/* Regulation Documents List */}
      <section className="py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Daftar Regulasi Terdata ({regulations.length})</h2>
          </div>

          <div className="space-y-4">
            {regulations.map((doc) => (
              <div
                key={doc.id}
                className="p-6 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-md">
                      {doc.category}
                    </span>
                    <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-md">
                      Tahun {doc.year}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Otoritas: {doc.authority}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {doc.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {doc.description}
                  </p>
                </div>

                <div className="shrink-0 flex items-center">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl shadow-xs transition-all w-full md:w-auto"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    <span>Download Dokumen ({doc.fileSize || 'PDF'})</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
