'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { submitAspirasiAction, trackAspirasiAction } from '@/app/actions/aspirasi';
import {
  FileText,
  Search,
  CheckCircle2,
  Lock,
  Copy,
  Clock,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const ASPIRASI_CATEGORIES = [
  'Aksesibilitas Fasilitas Publik',
  'Pendidikan & Sekolah Inklusi',
  'Kesehatan & Layanan Medik',
  'Pekerjaan & Ketenagakerjaan',
  'Pelayanan Publik & Administrasi',
  'Diskriminasi & Perlakuan Tidak Adil',
  'Kekerasan Terhadap Disabilitas',
  'Lainnya',
];

const STATUS_LABELS: Record<string, { label: string; color: string; desc: string }> = {
  RECEIVED: {
    label: 'Diterima',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    desc: 'Laporan Anda telah berhasil masuk ke sistem OCI dan menunggu penelaahan tim verifikasi.',
  },
  VERIFIED: {
    label: 'Diverifikasi',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    desc: 'Laporan telah divalidasi oleh tim advokasi dan sedang diagendakan tindakan tindak lanjut.',
  },
  IN_PROGRESS: {
    label: 'Dalam Proses Advokasi',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    desc: 'Tim OCI sedang melakukan koordinasi, audiensi, atau pendampingan bersama instansi terkait.',
  },
  RESOLVED: {
    label: 'Selesai / Ditindaklanjuti',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    desc: 'Aspirasi telah selesai ditindaklanjuti dan rekomendasi/solusi telah disampaikan.',
  },
};

export default function AspirasiPage() {
  const [activeTab, setActiveTab] = useState<'submit' | 'track'>('submit');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState(ASPIRASI_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [isContactable, setIsContactable] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccessTicket, setSubmitSuccessTicket] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Tracking State
  const [searchTicket, setSearchTicket] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackError, setTrackError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    const res = await submitAspirasiAction({
      name,
      email,
      phone,
      location,
      category,
      description,
      isContactable,
    });

    setSubmitting(false);

    if (res.error) {
      setFormError(res.error);
    } else if (res.ticketCode) {
      setSubmitSuccessTicket(res.ticketCode);
      setName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setDescription('');
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTicket.trim()) return;
    setTrackError(null);
    setTrackingLoading(true);

    const res = await trackAspirasiAction(searchTicket);
    setTrackingLoading(false);

    if (res.error) {
      setTrackError(res.error);
      setTrackResult(null);
    } else if (res.report) {
      setTrackResult(res.report);
    }
  };

  const copyTicket = () => {
    if (submitSuccessTicket) {
      navigator.clipboard.writeText(submitSuccessTicket);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Kanal Partisipasi
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Sampaikan Aspirasi Inklusi
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Laporkan hambatan aksesibilitas fasilitas publik, usulan kebijakan, atau pengaduan diskriminasi di Kabupaten Cirebon.
          </p>
        </div>
      </section>

      {/* Mode Switcher Tabs */}
      <section className="py-12 bg-slate-50 min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-center p-1.5 bg-slate-200/80 rounded-2xl max-w-md mx-auto">
            <button
              type="button"
              onClick={() => setActiveTab('submit')}
              className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'submit' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Form Aspirasi Baru
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('track')}
              className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'track' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Lacak Status Tiket
            </button>
          </div>

          {/* TAB 1: FORM PENGIRIMAN ASPIRASI */}
          {activeTab === 'submit' && (
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              {submitSuccessTicket ? (
                <div className="text-center py-8 space-y-5 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      Aspirasi Anda Berhasil Dikirimkan!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      Terima kasih telah berkontribusi menyuarakan ruang yang lebih inklusif. Simpan nomor tiket berikut untuk melacak perkembangan penanganan:
                    </p>
                  </div>

                  <div className="p-4 bg-teal-50 border-2 border-teal-500/30 rounded-2xl max-w-xs mx-auto flex items-center justify-between">
                    <span className="font-mono font-black text-lg text-teal-900 tracking-wider">
                      {submitSuccessTicket}
                    </span>
                    <button
                      type="button"
                      onClick={copyTicket}
                      className="p-2 bg-white rounded-xl text-teal-700 hover:bg-teal-100 transition-colors"
                      title="Salin Nomor Tiket"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  {copied && <p className="text-xs text-emerald-600 font-bold">Nomor tiket berhasil disalin!</p>}

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTicket(submitSuccessTicket);
                        setActiveTab('track');
                      }}
                      className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all"
                    >
                      Lihat Status Tiket
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccessTicket(null)}
                      className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                    >
                      Kirim Aspirasi Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {formError && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nama Lengkap <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Ahmad Faisal"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nomor WhatsApp / HP Aktif <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08123456789"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email (Opsional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Lokasi / Kecamatan di Cirebon <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Contoh: Kec. Sumber / Weru"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kategori Aspirasi / Pengaduan <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    >
                      {ASPIRASI_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Deskripsi & Kronologi Aspirasi / Masalah <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Jelaskan secara rinci permasalahan, nama tempat/fasilitas yang dimaksud, dan harapan tindak lanjut..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed"
                    />
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isContactable}
                        onChange={(e) => setIsContactable(e.target.checked)}
                        className="w-4 h-4 text-teal-600 rounded border-slate-300 mt-0.5 focus:ring-teal-500"
                      />
                      <span className="text-xs text-slate-700 font-medium leading-tight">
                        Saya bersedia dihubungi oleh Tim Advokasi OCI melalui WhatsApp/Telepon untuk klarifikasi data lebih lanjut.
                      </span>
                    </label>

                    <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                      <Lock className="w-3.5 h-3.5 text-teal-700" />
                      <span>Data pribadi Anda tidak akan pernah dipublikasikan tanpa persetujuan eksplisit.</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Memproses Pengiriman...</span>
                    ) : (
                      <>
                        <FileText className="w-4 h-4" />
                        <span>Kirim Aspirasi & Terbitkan Nomor Tiket</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: LACAK TIKET ASPIRASI */}
          {activeTab === 'track' && (
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="text-center space-y-1">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Lacak Status Penanganan Aspirasi
                </h2>
                <p className="text-xs text-slate-500">
                  Masukkan nomor tiket yang Anda dapatkan saat mengirimkan aspirasi.
                </p>
              </div>

              <form onSubmit={handleTrack} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={searchTicket}
                  onChange={(e) => setSearchTicket(e.target.value.toUpperCase())}
                  placeholder="Contoh: ASP-2026-000124"
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="submit"
                  disabled={trackingLoading}
                  className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0 disabled:opacity-50"
                >
                  {trackingLoading ? 'Mencari...' : 'Lacak Tiket'}
                </button>
              </form>

              {trackError && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{trackError}</span>
                </div>
              )}

              {trackResult && (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 animate-in fade-in">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <div className="text-[11px] text-slate-400 font-semibold">Nomor Tiket:</div>
                      <div className="font-mono text-base font-black text-slate-900">{trackResult.ticketCode}</div>
                    </div>
                    <div>
                      <span className={`px-3 py-1 text-xs font-bold rounded-lg border ${
                        STATUS_LABELS[trackResult.status]?.color || 'bg-slate-100 text-slate-800'
                      }`}>
                        {STATUS_LABELS[trackResult.status]?.label || trackResult.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium">Kategori:</span>
                      <div className="font-bold text-slate-800 mt-0.5">{trackResult.category}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">Wilayah:</span>
                      <div className="font-bold text-slate-800 mt-0.5">{trackResult.location}</div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs text-slate-400 font-medium">Keterangan Tahapan:</span>
                    <p className="text-xs text-slate-700 font-medium mt-1 leading-relaxed">
                      {STATUS_LABELS[trackResult.status]?.desc}
                    </p>
                  </div>

                  {trackResult.adminNotes && (
                    <div className="p-3 bg-teal-50 rounded-xl border border-teal-200 text-xs space-y-1">
                      <span className="font-bold text-teal-900">Catatan Tim Advokasi:</span>
                      <p className="text-teal-950 leading-relaxed">{trackResult.adminNotes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
