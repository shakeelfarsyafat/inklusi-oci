'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { submitPartnershipAction } from '@/app/actions/kolaborasi';
import {
  Handshake,
  CheckCircle2,
  AlertCircle,
  Building2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

const PARTNERSHIP_TYPES = [
  'Program Bersama & Pelatihan Vokasi',
  'CSR & Sponsorship Fasilitas / Alat Bantu',
  'Edukasi & Pengabdian Masyarakat Kampus',
  'Riset Kebijakan & Kajian Inklusi',
  'Pemberdayaan UMKM Difabel & Rantai Pasok',
  'Publikasi Media & Kampanye Kesadaran',
  'Teknologi & Aksesibilitas Digital',
  'Lainnya',
];

export default function KolaborasiPage() {
  const [organizationName, setOrganizationName] = useState('');
  const [picName, setPicName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [partnershipType, setPartnershipType] = useState(PARTNERSHIP_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    const res = await submitPartnershipAction({
      organizationName,
      picName,
      email,
      phone,
      partnershipType,
      message,
    });

    setSubmitting(false);

    if (res.error) {
      setFormError(res.error);
    } else {
      setIsSuccess(true);
    }
  };

  return (
    <PublicLayout>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-teal-800/80 px-3.5 py-1.5 rounded-full border border-teal-600/40">
            Kemitraan Strategis
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Kolaborasi & Kemitraan OCI
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Terbuka bagi Perguruan Tinggi, Perusahaan (CSR), Instansi Pemerintah, NGO, dan Komunitas untuk membangun sinergi inklusif di Cirebon.
          </p>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="py-12 bg-slate-50 min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            {isSuccess ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Usulan Kolaborasi Berhasil Terkirim!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Terima kasih atas minat kemitraan Anda. Tim kemitraan OCI akan menindaklanjuti dan menghubungi PIC Anda untuk diskusi lebih lanjut.
                </p>
                <div className="pt-4">
                  <Link
                    href="/"
                    className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all inline-block"
                  >
                    Kembali ke Beranda
                  </Link>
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
                      Nama Lembaga / Perusahaan / Kampus <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="Contoh: PT Cirebon Mandiri / Universitas X"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Penanggung Jawab (PIC) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={picName}
                      onChange={(e) => setPicName(e.target.value)}
                      placeholder="Nama lengkap PIC"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Resmi Lembaga / PIC <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="pic@instansi.co.id"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nomor WhatsApp / HP Kontak <span className="text-red-500">*</span>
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

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bentuk / Skema Kemitraan yang Diusulkan <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  >
                    {PARTNERSHIP_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ringkasan Proposal / Bentuk Kolaborasi yang Diharapkan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Jelaskan gambaran umum kegiatan, sasaran, timeline rencana, dan kontribusi timbal balik yang diharapkan..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Mengirimkan Usulan Kemitraan...</span>
                  ) : (
                    <>
                      <Handshake className="w-4 h-4" />
                      <span>Kirim Formulir Usulan Kemitraan</span>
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
