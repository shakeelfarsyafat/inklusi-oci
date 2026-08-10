'use client';

import React, { useState } from 'react';
import { createProgramAction, updateProgramAction, deleteProgramAction } from '@/app/actions/admin-crud';
import {
  Plus,
  Trash2,
  Edit3,
  Search,
  MapPin,
  X,
  ExternalLink,
  Users,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

interface ProgramItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  location: string;
  period: string;
  targetBeneficiaries: number;
  currentBeneficiaries: number;
  coverImage: string;
  achievements?: string | null;
  status: string;
}

const CATEGORIES = [
  'Pemberdayaan Ekonomi',
  'Advokasi Hak & Hukum',
  'Pendidikan & Keterampilan',
  'Aksesibilitas Fasilitas',
  'Kesehatan & Rehabilitasi',
  'Sosial & Komunitas',
];

export function ProgramManagerClient({ initialPrograms }: { initialPrograms: ProgramItem[] }) {
  const [programs, setPrograms] = useState<ProgramItem[]>(initialPrograms);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ProgramItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Pemberdayaan Ekonomi');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Kabupaten Cirebon');
  const [period, setPeriod] = useState('Januari - Desember 2026');
  const [targetBeneficiaries, setTargetBeneficiaries] = useState(100);
  const [currentBeneficiaries, setCurrentBeneficiaries] = useState(25);
  const [coverImage, setCoverImage] = useState('');
  const [achievements, setAchievements] = useState('');
  const [status, setStatus] = useState('ACTIVE');
  const [submitting, setSubmitting] = useState(false);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setTitle('');
    setSlug('');
    setCategory('Pemberdayaan Ekonomi');
    setSummary('');
    setDescription('');
    setLocation('Kabupaten Cirebon');
    setPeriod('Januari - Desember 2026');
    setTargetBeneficiaries(100);
    setCurrentBeneficiaries(25);
    setCoverImage('https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&auto=format&fit=crop&q=80');
    setAchievements('');
    setStatus('ACTIVE');
    setShowModal(true);
  };

  const openEditModal = (prog: ProgramItem) => {
    setEditingItem(prog);
    setTitle(prog.title);
    setSlug(prog.slug);
    setCategory(prog.category);
    setSummary(prog.summary);
    setDescription(prog.description);
    setLocation(prog.location || 'Kabupaten Cirebon');
    setPeriod(prog.period || '');
    setTargetBeneficiaries(prog.targetBeneficiaries || 100);
    setCurrentBeneficiaries(prog.currentBeneficiaries || 0);
    setCoverImage(prog.coverImage);
    setAchievements(prog.achievements || '');
    setStatus(prog.status || 'ACTIVE');
    setShowModal(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingItem) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (editingItem) {
      // UPDATE
      const res = await updateProgramAction(editingItem.id, {
        title,
        slug,
        category,
        summary,
        description,
        location,
        period,
        targetBeneficiaries: Number(targetBeneficiaries),
        currentBeneficiaries: Number(currentBeneficiaries),
        coverImage,
        achievements,
        status,
      });

      setSubmitting(false);

      if (res.success && res.program) {
        setPrograms(programs.map((p) => (p.id === editingItem.id ? (res.program as unknown as ProgramItem) : p)));
        setShowModal(false);
        showToast('success', `Program "${title}" berhasil diperbarui!`);
      } else {
        showToast('error', 'Gagal memperbarui program.');
      }
    } else {
      // CREATE
      const res = await createProgramAction({
        title,
        slug,
        category,
        summary,
        description,
        location,
        period,
        targetBeneficiaries: Number(targetBeneficiaries),
        currentBeneficiaries: Number(currentBeneficiaries),
        coverImage,
        achievements,
        status,
      });

      setSubmitting(false);

      if (res.success && res.program) {
        setPrograms([res.program as unknown as ProgramItem, ...programs]);
        setShowModal(false);
        showToast('success', `Program "${title}" berhasil ditambahkan!`);
      } else {
        showToast('error', 'Gagal menambah program baru.');
      }
    }
  };

  const handleDelete = async (prog: ProgramItem) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus program "${prog.title}"?`)) return;
    setDeletingId(prog.id);
    const res = await deleteProgramAction(prog.id);
    if (res.success) {
      setPrograms(programs.filter((p) => p.id !== prog.id));
      showToast('success', `Program "${prog.title}" berhasil dihapus.`);
    } else {
      showToast('error', 'Gagal menghapus program.');
    }
    setDeletingId(null);
  };

  const filtered = programs.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] max-w-md animate-in slide-in-from-top-5 duration-200">
          <div
            className={`p-4 rounded-2xl shadow-xl border flex items-center space-x-3 text-white ${
              toast.type === 'success' ? 'bg-[#0F766E] border-teal-400' : 'bg-red-600 border-red-400'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#F4B942] shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-white shrink-0" />
            )}
            <span className="text-xs font-bold">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama program atau kategori..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
          />
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Program Baru</span>
        </button>
      </div>

      {/* Program Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Program Inklusi</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Capaian Penerima Manfaat</th>
                <th className="p-4">Lokasi</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    Tidak ada program yang sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 max-w-sm">
                      <div className="flex items-center space-x-3">
                        <img
                          src={p.coverImage}
                          alt={p.title}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="overflow-hidden">
                          <div className="font-bold text-slate-900 line-clamp-1">{p.title}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{p.period}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-[#8a5704] font-bold text-[10px]">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="font-bold text-[#0F766E]">{p.currentBeneficiaries}</span>
                      <span className="text-slate-400"> / {p.targetBeneficiaries} Penerima</span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-slate-500 font-medium">{p.location}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[10px] ${
                          p.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {p.status === 'ACTIVE' ? 'Berjalan' : 'Selesai'}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-right space-x-1.5">
                      <Link
                        href={`/program/${p.slug}`}
                        target="_blank"
                        className="p-1.5 inline-block text-slate-400 hover:text-[#0F766E] hover:bg-teal-50 rounded-lg transition-colors"
                        title="Lihat di Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="p-1.5 text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit Program"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        disabled={deletingId === p.id}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Hapus Program"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Mutakhir Form Create / Edit Program */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-black text-[#172033]">
                {editingItem ? 'Edit / Ubah Program Inklusi' : 'Tambah Program Inklusi Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Judul Program</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: Desa Inklusi Mandiri & Ramah Difabel"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="desa-inklusi-mandiri"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Program</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Periode Program</label>
                  <input
                    type="text"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="Januari - Desember 2026"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Lokasi Pelaksanaan</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Kabupaten Cirebon"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Capaian Saat Ini (Orang)</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={currentBeneficiaries}
                    onChange={(e) => setCurrentBeneficiaries(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Target Total (Orang)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={targetBeneficiaries}
                    onChange={(e) => setTargetBeneficiaries(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status Program</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  >
                    <option value="ACTIVE">Berjalan (ACTIVE)</option>
                    <option value="COMPLETED">Selesai (COMPLETED)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ringkasan Program</label>
                <textarea
                  rows={2}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Ringkasan singkat program untuk kartu daftar program..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Lengkap & Sasaran</label>
                <textarea
                  rows={5}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan latar belakang, tujuan, ruang lingkup, dan hasil yang diharapkan..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E] leading-relaxed"
                />
              </div>

              {/* Cover Image URL & Live Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL Gambar Sampul (Cover Image)</label>
                <input
                  type="text"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
                {coverImage && (
                  <div className="mt-2 relative rounded-xl overflow-hidden h-36 border border-slate-200 bg-slate-100">
                    <img src={coverImage} alt="Preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded">Pratinjau Gambar</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl shadow-md cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Menyimpan...' : editingItem ? 'Simpan Perubahan' : 'Terbitkan Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
