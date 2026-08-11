'use client';

import React, { useState } from 'react';
import {
  saveHeroImageSettingAction,
  createGalleryAlbumAction,
  updateGalleryAlbumAction,
  deleteGalleryAlbumAction,
  addGalleryItemAction,
  deleteGalleryItemAction,
} from '@/app/actions/admin-crud';
import {
  Camera,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  X,
  Calendar,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Loader2,
  Eye,
  Layers,
} from 'lucide-react';
import Link from 'next/link';

interface GalleryItem {
  id: string;
  albumId: string;
  title?: string | null;
  imageUrl: string;
  caption?: string | null;
  createdAt?: Date;
}

interface AlbumItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: Date;
  location: string;
  coverImage: string;
  items: GalleryItem[];
}

interface HeroSettings {
  imageUrl: string;
  badge: string;
  title: string;
  alt: string;
  focusBadge: string;
  focusTitle: string;
}

const HERO_PRESETS = [
  {
    name: 'Batik Trusmi Difabel',
    url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop&q=80',
    badge: 'Kemandirian & Karya',
    title: 'Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon',
  },
  {
    name: 'Pelatihan Komunitas Difabel',
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&auto=format&fit=crop&q=80',
    badge: 'Pemberdayaan Digital',
    title: 'Pelatihan Literasi Digital & Vokasi Difabel Cirebon',
  },
  {
    name: 'Aksi Solidaritas & Advokasi',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&auto=format&fit=crop&q=80',
    badge: 'Advokasi & Hak',
    title: 'Gerakan Bersama Cirebon Ramah Disabilitas & Setara',
  },
  {
    name: 'Anyaman & Kerajinan Bambu',
    url: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=900&auto=format&fit=crop&q=80',
    badge: 'Kriya & Kreativitas',
    title: 'Karya Anyaman Tradisional Buatan Sahabat Difabel',
  },
];

export function GalleryManagerClient({
  initialAlbums,
  initialHeroSettings,
}: {
  initialAlbums: AlbumItem[];
  initialHeroSettings: HeroSettings;
}) {
  const [activeTab, setActiveTab] = useState<'hero' | 'albums'>('hero');
  const [albums, setAlbums] = useState<AlbumItem[]>(initialAlbums);
  const [heroSettings, setHeroSettings] = useState<HeroSettings>(initialHeroSettings);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Hero form state
  const [heroUrl, setHeroUrl] = useState(initialHeroSettings.imageUrl);
  const [heroBadge, setHeroBadge] = useState(initialHeroSettings.badge);
  const [heroTitle, setHeroTitle] = useState(initialHeroSettings.title);
  const [heroAlt, setHeroAlt] = useState(initialHeroSettings.alt);
  const [heroFocusBadge, setHeroFocusBadge] = useState(initialHeroSettings.focusBadge);
  const [heroFocusTitle, setHeroFocusTitle] = useState(initialHeroSettings.focusTitle);
  const [savingHero, setSavingHero] = useState(false);

  // Album modal states
  const [showAlbumModal, setShowAlbumModal] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<AlbumItem | null>(null);
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumDescription, setAlbumDescription] = useState('');
  const [albumDate, setAlbumDate] = useState('');
  const [albumLocation, setAlbumLocation] = useState('Kabupaten Cirebon');
  const [albumCover, setAlbumCover] = useState('');
  const [savingAlbum, setSavingAlbum] = useState(false);

  // Manage Photos modal state
  const [selectedAlbumForPhotos, setSelectedAlbumForPhotos] = useState<AlbumItem | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [addingPhoto, setAddingPhoto] = useState(false);
  const [deletingPhotoId, setDeletingPhotoId] = useState<string | null>(null);

  // Delete modal state
  const [albumToDelete, setAlbumToDelete] = useState<AlbumItem | null>(null);
  const [deletingAlbum, setDeletingAlbum] = useState(false);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  // 1. SAVE HERO SETTINGS
  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroUrl.trim()) {
      showToast('error', 'URL gambar Hero wajib diisi.');
      return;
    }

    setSavingHero(true);
    try {
      const res = await saveHeroImageSettingAction({
        imageUrl: heroUrl,
        badge: heroBadge,
        title: heroTitle,
        alt: heroAlt,
        focusBadge: heroFocusBadge,
        focusTitle: heroFocusTitle,
      });

      if (res.success) {
        setHeroSettings({
          imageUrl: heroUrl,
          badge: heroBadge,
          title: heroTitle,
          alt: heroAlt,
          focusBadge: heroFocusBadge,
          focusTitle: heroFocusTitle,
        });
        showToast('success', 'Pengaturan visual Hero Beranda berhasil disimpan!');
      } else {
        showToast('error', (res as any).error || 'Gagal menyimpan pengaturan Hero.');
      }
    } catch (err: any) {
      showToast('error', err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setSavingHero(false);
    }
  };

  // 2. ALBUM CRUD
  const openCreateAlbumModal = () => {
    setEditingAlbum(null);
    setAlbumTitle('');
    setAlbumDescription('');
    setAlbumDate(new Date().toISOString().slice(0, 10));
    setAlbumLocation('Kabupaten Cirebon');
    setAlbumCover('https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800');
    setShowAlbumModal(true);
  };

  const openEditAlbumModal = (alb: AlbumItem) => {
    setEditingAlbum(alb);
    setAlbumTitle(alb.title);
    setAlbumDescription(alb.description);
    setAlbumDate(new Date(alb.date).toISOString().slice(0, 10));
    setAlbumLocation(alb.location);
    setAlbumCover(alb.coverImage);
    setShowAlbumModal(true);
  };

  const handleSaveAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle.trim()) {
      showToast('error', 'Judul album wajib diisi.');
      return;
    }

    setSavingAlbum(true);
    try {
      if (editingAlbum) {
        // Edit
        const res = await updateGalleryAlbumAction(editingAlbum.id, {
          title: albumTitle,
          description: albumDescription,
          date: albumDate,
          location: albumLocation,
          coverImage: albumCover,
        });

        if (res.success && res.album) {
          const updated = res.album as unknown as AlbumItem;
          setAlbums(albums.map((a) => (a.id === editingAlbum.id ? updated : a)));
          setShowAlbumModal(false);
          showToast('success', `Album "${albumTitle}" berhasil diperbarui!`);
        } else {
          showToast('error', (res as any).error || 'Gagal memperbarui album.');
        }
      } else {
        // Create
        const res = await createGalleryAlbumAction({
          title: albumTitle,
          description: albumDescription,
          date: albumDate,
          location: albumLocation,
          coverImage: albumCover,
        });

        if (res.success && res.album) {
          const created = res.album as unknown as AlbumItem;
          setAlbums([created, ...albums]);
          setShowAlbumModal(false);
          showToast('success', `Album "${albumTitle}" berhasil ditambahkan!`);
        } else {
          showToast('error', (res as any).error || 'Gagal menambahkan album.');
        }
      }
    } catch (err: any) {
      showToast('error', err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setSavingAlbum(false);
    }
  };

  const handleExecuteDeleteAlbum = async () => {
    if (!albumToDelete) return;
    setDeletingAlbum(true);

    try {
      const res = await deleteGalleryAlbumAction(albumToDelete.id);
      if (res.success) {
        setAlbums(albums.filter((a) => a.id !== albumToDelete.id));
        showToast('success', `Album "${albumToDelete.title}" berhasil dihapus.`);
        setAlbumToDelete(null);
      } else {
        showToast('error', (res as any).error || 'Gagal menghapus album.');
      }
    } catch (err: any) {
      showToast('error', err.message || 'Gagal menghapus album.');
    } finally {
      setDeletingAlbum(false);
    }
  };

  // 3. PHOTO ITEMS INSIDE ALBUM
  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlbumForPhotos || !newPhotoUrl.trim()) {
      showToast('error', 'URL foto wajib diisi.');
      return;
    }

    setAddingPhoto(true);
    try {
      const res = await addGalleryItemAction({
        albumId: selectedAlbumForPhotos.id,
        imageUrl: newPhotoUrl,
        title: newPhotoTitle,
        caption: newPhotoCaption,
      });

      if (res.success && res.item) {
        const newItem = res.item as unknown as GalleryItem;
        const updatedAlbum = {
          ...selectedAlbumForPhotos,
          items: [...selectedAlbumForPhotos.items, newItem],
        };
        setSelectedAlbumForPhotos(updatedAlbum);
        setAlbums(albums.map((a) => (a.id === updatedAlbum.id ? updatedAlbum : a)));
        setNewPhotoUrl('');
        setNewPhotoTitle('');
        setNewPhotoCaption('');
        showToast('success', 'Foto berhasil ditambahkan ke album!');
      } else {
        showToast('error', (res as any).error || 'Gagal menambahkan foto.');
      }
    } catch (err: any) {
      showToast('error', err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setAddingPhoto(false);
    }
  };

  const handleDeletePhoto = async (itemId: string) => {
    if (!selectedAlbumForPhotos) return;
    setDeletingPhotoId(itemId);

    try {
      const res = await deleteGalleryItemAction(itemId);
      if (res.success) {
        const updatedAlbum = {
          ...selectedAlbumForPhotos,
          items: selectedAlbumForPhotos.items.filter((item) => item.id !== itemId),
        };
        setSelectedAlbumForPhotos(updatedAlbum);
        setAlbums(albums.map((a) => (a.id === updatedAlbum.id ? updatedAlbum : a)));
        showToast('success', 'Foto berhasil dihapus.');
      } else {
        showToast('error', (res as any).error || 'Gagal menghapus foto.');
      }
    } catch (err: any) {
      showToast('error', err.message || 'Gagal menghapus foto.');
    } finally {
      setDeletingPhotoId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-[99999] max-w-md animate-in slide-in-from-top-5 duration-200">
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

      {/* Tabs Navigation Header */}
      <div className="flex items-center space-x-3 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('hero')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'hero'
              ? 'bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/20'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#F4B942]" />
          <span>Gambar Visual Hero Beranda</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('albums')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'albums'
              ? 'bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/20'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>Album & Foto Dokumentasi ({albums.length})</span>
        </button>
      </div>

      {/* TAB 1: PENGATURAN GAMBAR HERO BERANDA */}
      {activeTab === 'hero' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Settings */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-[11px] font-extrabold uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Landing Page Showcase</span>
              </div>
              <h2 className="text-lg font-black text-[#172033]">Ubah Gambar & Teks Hero Beranda</h2>
              <p className="text-xs text-slate-500">
                Atur foto utama dan teks pendukung yang tampil di bagian Hero halaman beranda publik.
              </p>
            </div>

            {/* Quick Presets */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Pilihan Cepat (*Preset* Gambar):</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {HERO_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setHeroUrl(preset.url);
                      setHeroBadge(preset.badge);
                      setHeroTitle(preset.title);
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-[#0F766E] hover:bg-teal-50/50 text-left transition-all text-[11px] cursor-pointer group"
                  >
                    <div className="font-bold text-slate-800 group-hover:text-[#0F766E] line-clamp-1">
                      {preset.name}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{preset.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSaveHero} className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Gambar Hero Utama <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={heroUrl}
                  onChange={(e) => setHeroUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Badge Tag Gambar</label>
                  <input
                    type="text"
                    required
                    value={heroBadge}
                    onChange={(e) => setHeroBadge(e.target.value)}
                    placeholder="Contoh: Kemandirian & Karya"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Alt Teks Gambar (Aksesibilitas)</label>
                  <input
                    type="text"
                    value={heroAlt}
                    onChange={(e) => setHeroAlt(e.target.value)}
                    placeholder="Deskripsi foto bagi pembaca layar..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Judul Keterangan Gambar di Dalam Foto <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  placeholder="Contoh: Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Label Kotak Melayang (Floating Badge)</label>
                  <input
                    type="text"
                    value={heroFocusBadge}
                    onChange={(e) => setHeroFocusBadge(e.target.value)}
                    placeholder="Contoh: Fokus Gerakan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Judul Kotak Melayang</label>
                  <input
                    type="text"
                    value={heroFocusTitle}
                    onChange={(e) => setHeroFocusTitle(e.target.value)}
                    placeholder="Contoh: Hak Asasi & Kesetaraan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={savingHero}
                  className="px-6 py-3 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {savingHero ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyimpan Pengaturan...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#F4B942]" />
                      <span>Simpan & Terapkan ke Beranda</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right: Real-time Live Preview */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F766E] to-[#172033] rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#F4B942] uppercase tracking-wider flex items-center">
                <Eye className="w-4 h-4 mr-1.5" /> Pratinjau Tampilan Beranda
              </span>
              <Link
                href="/"
                target="_blank"
                className="text-[11px] text-teal-200 hover:text-white flex items-center underline"
              >
                Buka Website ➔
              </Link>
            </div>

            <div className="relative mx-auto max-w-sm pt-4 pb-8">
              {/* Preview Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-4/3 sm:aspect-5/4 bg-slate-800">
                <img
                  src={heroUrl || 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900'}
                  alt={heroAlt || 'Preview Hero'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#172033] bg-[#F4B942] px-2 py-0.5 rounded font-black">
                    {heroBadge || 'Kemandirian & Karya'}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-white mt-1 leading-snug">
                    {heroTitle || 'Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon'}
                  </h3>
                </div>
              </div>

              {/* Floating Badge Preview */}
              <div className="absolute bottom-2 -left-2 bg-[#FFFFFF] text-[#172033] p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-2.5">
                <div className="p-2 bg-[#0F766E]/10 text-[#0F766E] rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase">{heroFocusBadge || 'Fokus Gerakan'}</div>
                  <div className="text-xs font-extrabold text-[#172033]">{heroFocusTitle || 'Hak Asasi & Kesetaraan'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANAJEMEN ALBUM & FOTO GALERI */}
      {activeTab === 'albums' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <div>
              <h2 className="text-sm font-black text-[#172033]">Daftar Album Dokumentasi Kegiatan OCI</h2>
              <p className="text-xs text-slate-500">Kelola album foto dan rekam jejak visual kegiatan inklusi</p>
            </div>

            <div className="flex items-center space-x-2">
              <Link
                href="/galeri"
                target="_blank"
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center space-x-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Lihat Galeri Publik</span>
              </Link>
              <button
                type="button"
                onClick={openCreateAlbumModal}
                className="px-4 py-2 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Album Baru</span>
              </button>
            </div>
          </div>

          {/* Albums Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.length === 0 ? (
              <div className="col-span-full p-12 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-center space-y-3">
                <Camera className="w-8 h-8 text-slate-300 mx-auto" />
                <h3 className="text-sm font-bold text-slate-800">Belum Ada Album Galeri</h3>
                <p className="text-xs text-slate-500">Klik &quot;Tambah Album Baru&quot; untuk membuat album dokumentasi pertama.</p>
              </div>
            ) : (
              albums.map((album) => (
                <div
                  key={album.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={album.coverImage || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800'}
                        alt={album.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                        {album.items?.length || 0} Foto
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center space-x-2 text-[11px] text-[#0F766E] font-bold">
                        <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>
                          {new Date(album.date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                        <span>•</span>
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-0.5" /> {album.location}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#172033] line-clamp-1">{album.title}</h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{album.description}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedAlbumForPhotos(album)}
                      className="px-3 py-1.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer shadow-2xs"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Kelola Foto ({album.items?.length || 0})</span>
                    </button>

                    <div className="flex items-center space-x-1">
                      <button
                        type="button"
                        onClick={() => openEditAlbumModal(album)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Edit Album"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setAlbumToDelete(album)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Hapus Album"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MODAL CREATE / EDIT ALBUM */}
      {showAlbumModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-black text-[#172033]">
                {editingAlbum ? 'Edit Album Galeri' : 'Tambah Album Galeri Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setShowAlbumModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAlbum} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Judul Album Dokumentasi <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={albumTitle}
                  onChange={(e) => setAlbumTitle(e.target.value)}
                  placeholder="Contoh: Workshop Batik Difabel Trusmi 2026"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal Kegiatan</label>
                  <input
                    type="date"
                    required
                    value={albumDate}
                    onChange={(e) => setAlbumDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Lokasi Kegiatan</label>
                  <input
                    type="text"
                    required
                    value={albumLocation}
                    onChange={(e) => setAlbumLocation(e.target.value)}
                    placeholder="Contoh: Kec. Plered, Cirebon"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL Foto Sampul Album</label>
                <input
                  type="text"
                  required
                  value={albumCover}
                  onChange={(e) => setAlbumCover(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Album</label>
                <textarea
                  rows={3}
                  required
                  value={albumDescription}
                  onChange={(e) => setAlbumDescription(e.target.value)}
                  placeholder="Ceritakan gambaran umum momen, peserta, dan tujuan dokumentasi ini..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAlbumModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingAlbum}
                  className="px-5 py-2 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
                >
                  {savingAlbum ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>{editingAlbum ? 'Simpan Perubahan' : 'Terbitkan Album'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL MANAGE PHOTOS IN ALBUM */}
      {selectedAlbumForPhotos && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-black text-[#172033]">
                  Kelola Foto Album: <span className="text-[#0F766E]">{selectedAlbumForPhotos.title}</span>
                </h2>
                <p className="text-xs text-slate-500">Tambahkan atau hapus foto dokumentasi dalam album ini</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAlbumForPhotos(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Add Photo Form */}
            <form onSubmit={handleAddPhoto} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-800 flex items-center">
                <Plus className="w-3.5 h-3.5 mr-1 text-[#0F766E]" /> Tambah Foto Baru ke Album
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <input
                    type="text"
                    required
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="URL Foto (https://images.unsplash.com/...)"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div className="sm:col-span-4">
                  <input
                    type="text"
                    value={newPhotoCaption}
                    onChange={(e) => setNewPhotoCaption(e.target.value)}
                    placeholder="Keterangan singkat / caption..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={addingPhoto}
                    className="w-full py-2 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
                  >
                    {addingPhoto ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>+ Upload</span>}
                  </button>
                </div>
              </div>
            </form>

            {/* Photos Grid in Album */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700">
                Daftar Foto ({selectedAlbumForPhotos.items?.length || 0} Foto)
              </span>

              {selectedAlbumForPhotos.items?.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
                  Belum ada foto dalam album ini. Masukkan URL foto di formulir atas untuk menambahkannya.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {selectedAlbumForPhotos.items.map((photo) => (
                    <div
                      key={photo.id}
                      className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-100 border border-slate-200 shadow-2xs"
                    >
                      <img src={photo.imageUrl} alt={photo.title || 'Foto'} className="w-full h-full object-cover" />
                      {photo.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 p-1.5 text-[10px] text-white truncate">
                          {photo.caption}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(photo.id)}
                        disabled={deletingPhotoId === photo.id}
                        className="absolute top-2 right-2 p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
                        title="Hapus Foto"
                      >
                        {deletingPhotoId === photo.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Trash2 className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedAlbumForPhotos(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CONFIRM DELETE ALBUM */}
      {albumToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Hapus Album Galeri</h3>
                <p className="text-xs text-slate-500">Semua foto di dalam album ini juga akan terhapus</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Apakah Anda yakin ingin menghapus album <strong>&quot;{albumToDelete.title}&quot;</strong>?
            </p>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setAlbumToDelete(null)}
                disabled={deletingAlbum}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleExecuteDeleteAlbum}
                disabled={deletingAlbum}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
              >
                {deletingAlbum ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Hapus Sekarang</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
