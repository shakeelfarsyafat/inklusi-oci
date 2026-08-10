import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  FileText,
  Download,
  ShieldCheck,
  TrendingUp,
  Award,
  CheckCircle2,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Transparansi & Akuntabilitas | Oemah Cherbon Inklusi',
  description: 'Laporan keuangan dan pertanggungjawaban pemanfaatan dana program OCI.',
};

export default async function TransparansiPage() {
  const reports = await prisma.financialReport.findMany({
    orderBy: { year: 'desc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Akuntabilitas Publik
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Laporan Transparansi & Keuangan
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Wujud integritas dan pertanggungjawaban moral OCI kepada masyarakat, donatur, dan mitra gerakan inklusi di Cirebon.
          </p>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-3 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md">
                      {rep.period}
                    </span>
                    <span className="text-xs font-bold text-slate-500">Tahun {rep.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {rep.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {rep.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-2 text-xs font-semibold">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-slate-400 block text-[11px]">Total Penerimaan:</span>
                      <span className="text-emerald-700 font-bold text-sm">
                        Rp {rep.totalIncome.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-slate-400 block text-[11px]">Total Penyaluran:</span>
                      <span className="text-teal-900 font-bold text-sm">
                        Rp {rep.totalExpense.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {rep.documentUrl && (
                    <a
                      href={rep.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all shadow-xs w-full md:w-auto"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      <span>Unduh Laporan PDF</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
