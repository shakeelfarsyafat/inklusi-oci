import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Heart,
  QrCode,
  Building,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Donasi Program Inklusi | Oemah Cherbon Inklusi',
  description: 'Dukung pengadaan alat bantu mobilitas, beasiswa vokasi, dan pendampingan hak disabilitas di Cirebon.',
};

export default async function DonasiPage() {
  const campaigns = await prisma.donationCampaign.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Gotong Royong Inklusi
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Salurkan Kebaikan untuk Kemandirian
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Setiap donasi Anda disalurkan secara transparan untuk pengadaan kursi roda adaptif, tongkat sensorik, dan beasiswa pelatihan usaha difabel di Kabupaten Cirebon.
          </p>
        </div>
      </section>

      {/* Campaigns Listing */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campaigns.map((camp) => {
              const percent =
                camp.targetAmount > 0
                  ? Math.min(100, Math.round((camp.collectedAmount / camp.targetAmount) * 100))
                  : 100;

              return (
                <div
                  key={camp.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={camp.coverImage}
                      alt={camp.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                        {camp.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {camp.description}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-500">Terkumpul:</span>
                        <span className="text-teal-900 font-bold">
                          Rp {camp.collectedAmount.toLocaleString('id-ID')} ({percent}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-teal-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Target: Rp {camp.targetAmount.toLocaleString('id-ID')}</span>
                        <span>{camp.donorCount} Donatur</span>
                      </div>
                    </div>

                    {/* Bank Transfer Info Box */}
                    {camp.bankInfo && (
                      <div className="p-4 bg-teal-50/80 rounded-2xl border border-teal-200 text-xs text-teal-950 space-y-1">
                        <div className="font-bold flex items-center text-teal-900">
                          <Building className="w-3.5 h-3.5 mr-1.5" />
                          Rekening Resmi Donasi:
                        </div>
                        <p className="font-mono font-bold text-slate-900">{camp.bankInfo}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparency Link Callout */}
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-teal-700" />
                Komitmen Akuntabilitas & Transparansi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Kami secara berkala mempublikasikan laporan pemanfaatan dana donasi dan program dampak secara terbuka.
              </p>
            </div>
            <Link
              href="/transparansi"
              className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center shrink-0"
            >
              <FileText className="w-4 h-4 mr-2" />
              <span>Lihat Laporan Transparansi</span>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
