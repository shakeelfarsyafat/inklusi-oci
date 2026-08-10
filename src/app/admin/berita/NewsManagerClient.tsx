'use client';

import React, { useState } from 'react';
import { createNewsAction, updateNewsAction, deleteNewsAction } from '@/app/actions/admin-crud';
import {
  Plus,
  Trash2,
  Edit3,
  Search,
  Calendar,
  X,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ImageIcon,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

interface NewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  coverImage: string;
  tags?: string | null;
  status: string;
  views: number;
  publishedAt: Date;
}

const CATEGORIES = [
  'Kegiatan',
  'Advokasi',
  'Pemberdayaan',
  'Edukasi',
  'Organisasi',
  'Kolaborasi',
];

export function NewsManagerClient({ initialNews }: { initialNews: NewsItem[] }) {
  const [newsList, setNewsList] = useState<NewsItem[]>(initialNews);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Kegiatan');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState('Inklusi, Cirebon');
  const [status, setStatus] = useState('PUBLISHED');
  const [submitting, setSubmitting] = useState(false);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setTitle('');
    setSlug('');
    setCategory('Kegiatan');
    setSummary('');
    setContent('');
    setCoverImage('https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80');
    setTags('Inklusi, Cirebon');
    setStatus('PUBLISHED');
    setShowModal(true);
  };

  const openEditModal = (news: NewsItem) => {
    setEditingItem(news);
    setTitle(news.title);
    setSlug(news.slug);
    setCategory(news.category);
    setSummary(news.summary);
    setContent(news.content);
    setCoverImage(news.coverImage);
    setTags(news.tags || '');
    setStatus(news.status || 'PUBLISHED');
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
      const res = await updateNewsAction(editingItem.id, {
        title,
        slug,
        summary,
        content,
        category,
        coverImage,
        tags,
        status,
      });

      setSubmitting(false);

      if (res.success && res.news) {
        setNewsList(newsList.map((n) => (n.id === editingItem.id ? (res.news as unknown as NewsItem) : n)));
        setShowModal(false);
        showToast('success', `Berita "${title}" berhasil diperbarui!`);
      } else {
        showToast('error', 'Gagal memperbarui berita.');
      }
    } else {
      // CREATE
      const res = await createNewsAction({
        title,
        slug,
        summary,
        content,
        category,
        coverImage,
        tags,
        status,
      });

      setSubmitting(false);

      if (res.success && res.news) {
        setNewsList([res.news as unknown as NewsItem, ...newsList]);
        setShowModal(false);
        showToast('success', `Berita "${title}" berhasil ditambahkan!`);
      } else {
        showToast('error', 'Gagal menambah berita baru.');
      }
    }
  };

  const handleDelete = async (news: NewsItem) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus berita "${news.title}"?`)) return;
    setDeletingId(news.id);
    const res = await deleteNewsAction(news.id);
    if (res.success) {
      setNewsList(newsList.filter((n) => n.id !== news.id));
      showToast('success', `Berita "${news.title}" berhasil dihapus.`);
    } else {
      showToast('error', 'Gagal menghapus berita.');
    }
    setDeletingId(null);
  };

  const filtered = newsList.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.category.toLowerCase().includes(search.toLowerCase())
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
            placeholder="Cari judul atau kategori berita..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
          />
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Berita Baru</span>
        </button>
      </div>

      {/* News Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Berita</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Status</th>
                <th className="p-4">Dilihat</th>
                <th className="p-4">Tanggal</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    Tidak ada berita yang sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map((news) => (
                  <tr key={news.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 max-w-sm">
                      <div className="flex items-center space-x-3">
                        <img
                          src={news.coverImage}
                          alt={news.title}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="overflow-hidden">
                          <div className="font-bold text-slate-900 line-clamp-1">{news.title}</div>
                          <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{news.summary}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0F766E]/10 text-[#0F766E] font-bold text-[10px]">
                        {news.category}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[10px] ${
                          news.status === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {news.status === 'PUBLISHED' ? 'Terbit' : 'Draft'}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                      {news.views}x
                    </td>
                    <td className="p-4 whitespace-nowrap text-slate-400">
                      {new Date(news.publishedAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="p-4 whitespace-nowrap text-right space-x-1.5">
                      <Link
                        href={`/berita/${news.slug}`}
                        target="_blank"
                        className="p-1.5 inline-block text-slate-400 hover:text-[#0F766E] hover:bg-teal-50 rounded-lg transition-colors"
                        title="Lihat di Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openEditModal(news)}
                        className="p-1.5 text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit Berita"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(news)}
                        disabled={deletingId === news.id}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Hapus Berita"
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

      {/* Modal Mutakhir Form Create / Edit Berita */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-black text-[#172033]">
                {editingItem ? 'Edit / Ubah Berita' : 'Tambah Berita / Warta Baru'}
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Judul Berita</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: OCI Selenggarakan Pelatihan Vokasi Batik Difabel"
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
                    placeholder="oci-pelatihan-vokasi-batik"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Berita</label>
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status Publikasi</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  >
                    <option value="PUBLISHED">Terbitkan (PUBLISHED)</option>
                    <option value="DRAFT">Draft (Draf)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ringkasan Singkat</label>
                <textarea
                  rows={2}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Ringkasan singkat berita yang tampil di kartu halaman depan..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Isi Berita Lengkap</label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Tuliskan isi berita atau siaran pers lengkap. Gunakan baris baru untuk paragraf..."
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
                  placeholder="https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
                {coverImage && (
                  <div className="mt-2 relative rounded-xl overflow-hidden h-36 border border-slate-200 bg-slate-100">
                    <img src={coverImage} alt="Preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded">Pratinjau Gambar</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tag / Kata Kunci (Dipisahkan Koma)</label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="Inklusi, Batik, Cirebon, Vokasi"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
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
                  {submitting ? 'Menyimpan...' : editingItem ? 'Simpan Perubahan' : 'Terbitkan Berita'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
