'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { submitVolunteerAction } from '@/app/actions/relawan';
import {
  Users,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Heart,
  Briefcase,
  Calendar,
} from 'lucide-react';

const SKILL_OPTIONS = [
  'IT & Web Development',
  'Desain Grafis & Media Sosial',
  'Fotografi & Videografi',
  'Bahasa Isyarat (BISINDO)',
  'Pendidikan & Pengajaran',
  'Advokasi Hukum & Kebijakan',
  'Pendampingan Sosial Lapangan',
  'Pendampingan UMKM & Usaha',
  'Fundraising & Kemitraan',
  'Administrasi & Kesekretariatan',
  'Lainnya',
];

export default function RelawanPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [domicile, setDomicile] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [interests, setInterests] = useState('Edukasi & Pelatihan');
  const [availability, setAvailability] = useState('Akhir Pekan (Sabtu - Minggu)');
  const [motivation, setMotivation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (selectedSkills.length === 0) {
      setFormError('Mohon pilih minimal 1 bidang keahlian atau kontribusi.');
      return;
    }

    setSubmitting(true);

    const res = await submitVolunteerAction({
      name,
      email,
      phone,
      domicile,
      skills: selectedSkills,
      experience,
      interests,
      availability,
      motivation,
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
            Keluarga Besar OCI
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Bergabung dalam Gerakan Inklusi
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Jadilah bagian dari relawan yang aktif membuka jalan kesetaraan, mendampingi program literasi, dan memberdayakan karya difabel di Cirebon.
          </p>
        </div>
      </section>

      {/* Volunteer Form */}
      <section className="py-12 bg-slate-50 min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            {isSuccess ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Terima Kasih Telah Mendaftar!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Data pendaftaran relawan Anda telah masuk ke sistem OCI. Tim koordinator relawan akan mengundang Anda ke sesi orientasi relawan inklusi angkatan berikutnya.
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
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama lengkap Anda"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Aktif <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nomor WhatsApp <span className="text-red-500">*</span>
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

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Domisili / Kecamatan di Cirebon <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={domicile}
                      onChange={(e) => setDomicile(e.target.value)}
                      placeholder="Contoh: Kec. Sumber, Kab. Cirebon"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                {/* Skill selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Bidang Keahlian / Kontribusi yang Ingin Diberikan <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SKILL_OPTIONS.map((skill) => {
                      const isSelected = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                            isSelected
                              ? 'bg-teal-700 text-white border-teal-700 font-bold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {isSelected && '✓ '} {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Minat Penempatan Program
                    </label>
                    <select
                      value={interests}
                      onChange={(e) => setInterests(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Edukasi & Pelatihan">Edukasi & Pelatihan</option>
                      <option value="Pendampingan UMKM">Pendampingan UMKM</option>
                      <option value="Advokasi & Hak Hukum">Advokasi & Hak Hukum</option>
                      <option value="Media & Publikasi">Media & Publikasi</option>
                      <option value="Event & Logistik">Event & Logistik</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Ketersediaan Waktu
                    </label>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Akhir Pekan (Sabtu - Minggu)">Akhir Pekan (Sabtu - Minggu)</option>
                      <option value="Hari Kerja (Senin - Jumat)">Hari Kerja (Senin - Jumat)</option>
                      <option value="Fleksibel / Sesuai Agenda">Fleksibel / Sesuai Agenda</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Motivasi & Alasan Ingin Bergabung Bersama OCI <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Ceritakan alasan Anda ingin bergabung dan apa yang ingin Anda capai bersama..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Memproses Pendaftaran...</span>
                  ) : (
                    <>
                      <Users className="w-4 h-4" />
                      <span>Kirim Formulir Pendaftaran Relawan</span>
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
