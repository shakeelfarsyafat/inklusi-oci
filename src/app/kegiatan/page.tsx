import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  Calendar,
  MapPin,
  Clock,
  Video,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Agenda & Kegiatan | Oemah Cherbon Inklusi',
  description: 'Kalender kegiatan, workshop, diskusi, dan pelatihan inklusif di Kabupaten Cirebon.',
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const resolvedParams = await searchParams;
  const statusFilter = resolvedParams?.status || 'ALL';

  const whereClause: any = {};
  if (statusFilter === 'UPCOMING') whereClause.status = 'UPCOMING';
  if (statusFilter === 'ONGOING') whereClause.status = 'ONGOING';
  if (statusFilter === 'COMPLETED') whereClause.status = 'COMPLETED';

  const events = await prisma.event.findMany({
    where: whereClause,
    orderBy: { date: 'asc' },
  });

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Agenda Kegiatan
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Ruang Belajar & Partisipasi Inklusif
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Ikuti berbagai workshop, seminar, audiensi kebijakan, dan kegiatan sosial bersama komunitas disabilitas di Cirebon.
          </p>
        </div>
      </section>

      {/* Filter Tabs & Grid */}
      <section className="py-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Status Switcher Tabs */}
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/kegiatan"
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'ALL'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua Kegiatan
            </Link>
            <Link
              href="/kegiatan?status=UPCOMING"
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'UPCOMING'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Akan Datang
            </Link>
            <Link
              href="/kegiatan?status=COMPLETED"
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'COMPLETED'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Telah Selesai
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Tidak ada kegiatan pada kategori ini</h3>
              <p className="text-xs text-slate-500">Cek kembali jadwal kegiatan lainnya secara berkala.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
                >
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={event.posterImage}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-teal-900/90 text-white text-[11px] font-extrabold px-3 py-1 rounded-lg">
                      {event.category}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {event.status === 'UPCOMING' ? 'Akan Datang' : 'Telah Terlaksana'}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-xs font-semibold text-teal-800">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {new Date(event.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-teal-800 transition-colors">
                        {event.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                      {event.accessibilityNotes && (
                        <div className="p-2.5 rounded-xl bg-teal-50 text-teal-900 text-[11px] font-medium">
                          ♿ {event.accessibilityNotes}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
