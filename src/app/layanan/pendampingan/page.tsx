'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { submitAssistanceAction } from '@/app/actions/pendampingan';
import {
  HeartHandshake,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Phone,
  FileCheck,
} from 'lucide-react';

const DISABILITY_TYPES = [
  'Disabilitas Fisik / Motorik',
  'Disabilitas Sensorik Netra',
  'Disabilitas Sensorik Rungu / Wicara',
  'Disabilitas Intelektual',
  'Disabilitas Mental / Psikososial',
  'Disabilitas Ganda',
  'Keluarga / Pendamping Difabel',
];

const NEEDS_CATEGORIES = [
  'Akses Layanan Publik (KTP-el, KK, BPJS PBI, dll)',
  'Advokasi & Bantuan Hukum Pro Bono',
  'Pendampingan Aksesibilitas Pendidikan / Sekolah',
  'Pelatihan Keterampilan & Vokasi Mandiri',
  'Bantuan Alat Mobilitas / Adaptif',
  'Konseling & Dukungan Psikososial',
  'Lainnya',
];

export default function PendampinganPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [disabilityType, setDisabilityType] = useState(DISABILITY_TYPES[0]);
  const [needsCategory, setNeedsCategory] = useState(NEEDS_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successTicket, setSuccessTicket] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    const res = await submitAssistanceAction({
      name,
      phone,
      email,
      location,
      disabilityType,
      needsCategory,
      description,
    });

    setSubmitting(false);

    if (res.error) {
      setFormError(res.error);
    } else if (res.ticketCode) {
      setSuccessTicket(res.ticketCode);
    }
  };

  const copyTicket = () => {
    if (successTicket) {
      navigator.clipboard.writeText(successTicket);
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
            Layanan Khusus
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Pengajuan Pendampingan OCI
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Layanan pendampingan hukum, advokasi akses kependudukan, alat bantu adaptif, dan pendampingan sosial bagi penyandang disabilitas di Cirebon.
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="py-12 bg-slate-50 min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            {successTicket ? (
              <div className="text-center py-8 space-y-5 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Permohonan Pendampingan Telah Diterima!
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Tim advokasi dan pendamping sosial OCI akan menghubungi Anda melalui WhatsApp atau telepon dalam 1-2 hari kerja untuk asesmen awal.
                  </p>
                </div>

                <div className="p-4 bg-teal-50 border-2 border-teal-500/30 rounded-2xl max-w-xs mx-auto flex items-center justify-between">
                  <span className="font-mono font-black text-lg text-teal-900 tracking-wider">
                    {successTicket}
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
                  <Link
                    href="/"
                    className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Kembali ke Beranda
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccessTicket(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setLocation('');
                      setDescription('');
                    }}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                  >
                    Ajukan Permohonan Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Strict Confidentiality Banner */}
                <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 text-teal-900 flex items-start space-x-3">
                  <Lock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <span className="font-bold block">Kerahasiaan Data Terjamin</span>
                    <p className="text-teal-800 leading-relaxed">
                      Seluruh informasi dan berkas pendampingan kasus bersifat privat. Hanya petugas advokasi berizin yang memiliki akses.
                    </p>
                  </div>
                </div>

                {formError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Pemohon / Pendamping <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama lengkap pemohon"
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
                      Alamat / Kecamatan di Cirebon <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Desa Weru Lor, Kec. Weru"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Ragam Disabilitas <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={disabilityType}
                      onChange={(e) => setDisabilityType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    >
                      {DISABILITY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Jenis Kebutuhan Pendampingan <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={needsCategory}
                      onChange={(e) => setNeedsCategory(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    >
                      {NEEDS_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ceritakan Kebutuhan atau Masalah yang Dihadapi <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan kondisi situasi saat ini, kendala yang dihadapi, dan bantuan spesifik yang diharapkan dari OCI..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Sedang Mengirim Permohonan...</span>
                  ) : (
                    <>
                      <HeartHandshake className="w-4 h-4" />
                      <span>Kirim Permohonan Pendampingan</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
