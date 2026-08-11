'use client';

import React, { useState } from 'react';
import {
  createProductAction,
  updateProductAction,
  deleteProductAction,
} from '@/app/actions/admin-crud';
import { createWhatsAppLink } from '@/lib/whatsapp';
import {
  Plus,
  Trash2,
  Edit2,
  Search,
  X,
  Phone,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  UserCheck,
} from 'lucide-react';
import Link from 'next/link';

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  entrepreneurName?: string | null;
  category: string;
  price?: number | null;
  description: string;
  image: string;
  orderPhone: string;
  isAvailable: boolean;
  createdAt: Date;
}

const CATEGORIES = [
  'Fashion & Batik',
  'Kerajinan Tangan',
  'Kuliner & Makanan',
  'Aksesoris & Souvenir',
  'Jasa & Keterampilan',
  'Lainnya',
];

export function ProductManagerClient({ initialProducts }: { initialProducts: ProductItem[] }) {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [entrepreneurName, setEntrepreneurName] = useState('');
  const [category, setCategory] = useState('Fashion & Batik');
  const [price, setPrice] = useState<number>(150000);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setName('');
    setEntrepreneurName('Sanggar Difabel Trusmi Cirebon');
    setCategory('Fashion & Batik');
    setPrice(150000);
    setDescription('');
    setImage('https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80');
    setOrderPhone('6281234567890');
    setShowModal(true);
  };

  const openEditModal = (prod: ProductItem) => {
    setEditingProduct(prod);
    setName(prod.name);
    setEntrepreneurName(prod.entrepreneurName || '');
    setCategory(prod.category || 'Fashion & Batik');
    setPrice(prod.price || 0);
    setDescription(prod.description || '');
    setImage(prod.image || '');
    setOrderPhone(prod.orderPhone || '');
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('error', 'Nama produk karya wajib diisi.');
      return;
    }
    if (!orderPhone.trim()) {
      showToast('error', 'Nomor WhatsApp pemesanan wajib diisi.');
      return;
    }

    setSubmitting(true);

    try {
      if (editingProduct) {
        // Edit existing product
        const res = await updateProductAction(editingProduct.id, {
          name,
          entrepreneurName,
          category,
          price: Number(price) || 0,
          description,
          image,
          orderPhone,
        });

        if (res.success && res.product) {
          setProducts(
            products.map((p) =>
              p.id === editingProduct.id ? (res.product as unknown as ProductItem) : p
            )
          );
          setShowModal(false);
          showToast('success', `Produk "${name}" berhasil diperbarui!`);
        } else {
          showToast('error', (res as any).error || 'Gagal memperbarui produk UMKM.');
        }
      } else {
        // Create new product
        const res = await createProductAction({
          name,
          entrepreneurName,
          category,
          price: Number(price) || 0,
          description,
          image,
          orderPhone,
        });

        if (res.success && res.product) {
          setProducts([res.product as unknown as ProductItem, ...products]);
          setShowModal(false);
          showToast('success', `Produk "${name}" berhasil ditambahkan!`);
          setName('');
          setDescription('');
        } else {
          showToast('error', (res as any).error || 'Gagal menambahkan produk UMKM.');
        }
      }
    } catch (err: any) {
      showToast('error', err.message || 'Terjadi kesalahan sistem saat menyimpan produk.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (prod: ProductItem) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus produk "${prod.name}"?`)) return;
    setDeletingId(prod.id);
    const res = await deleteProductAction(prod.id);
    if (res.success) {
      setProducts(products.filter((p) => p.id !== prod.id));
      showToast('success', `Produk "${prod.name}" berhasil dihapus.`);
    } else {
      showToast('error', (res as any).error || 'Gagal menghapus produk.');
    }
    setDeletingId(null);
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      (p.entrepreneurName && p.entrepreneurName.toLowerCase().includes(search.toLowerCase()))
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

      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama karya, pelaku usaha, atau kategori..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
          />
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk UMKM</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Produk Karya</th>
                <th className="p-4">Pelaku Usaha / Pengrajin</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Harga</th>
                <th className="p-4">WhatsApp Pemesanan</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">
                    Belum ada produk UMKM yang terdaftar. Klik &quot;Tambah Produk UMKM&quot; untuk menambahkan karya baru.
                  </td>
                </tr>
              ) : (
                filtered.map((prod) => {
                  const waUrl = createWhatsAppLink(
                    prod.orderPhone,
                    `Halo, saya ingin menanyakan produk "${prod.name}" yang ada di katalog OCI.`
                  );

                  return (
                    <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 max-w-sm">
                        <div className="flex items-center space-x-3">
                          <img
                            src={prod.image || 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800'}
                            alt={prod.name}
                            className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-100"
                          />
                          <div>
                            <div className="font-bold text-slate-900 line-clamp-1">{prod.name}</div>
                            <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{prod.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <div className="font-bold text-slate-800 flex items-center space-x-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                          <span>{prod.entrepreneurName || 'Pelaku Usaha Difabel'}</span>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-lg bg-[#F4B942]/20 text-[#8a5704] font-bold text-[10px]">
                          {prod.category}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap font-black text-[#172033]">
                        {prod.price ? `Rp ${prod.price.toLocaleString('id-ID')}` : 'Variatif'}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold transition-all text-xs"
                          title="Tes Hubungi via WhatsApp"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>+{prod.orderPhone.replace(/\D/g, '')}</span>
                        </a>
                      </td>
                      <td className="p-4 whitespace-nowrap text-right space-x-1.5">
                        <Link
                          href="/karya"
                          target="_blank"
                          className="p-1.5 inline-block text-slate-400 hover:text-[#0F766E] hover:bg-teal-50 rounded-lg transition-colors"
                          title="Lihat di Katalog Publik"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => openEditModal(prod)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Edit Produk"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(prod)}
                          disabled={deletingId === prod.id}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Create & Edit Product */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-black text-[#172033]">
                  {editingProduct ? 'Edit Produk Karya UMKM' : 'Tambah Produk Karya UMKM Baru'}
                </h2>
                <p className="text-xs text-slate-500">
                  {editingProduct
                    ? 'Perbarui informasi produk dan nomor kontak pemesanan'
                    : 'Lengkapi formulir berikut untuk mempublikasikan produk UMKM difabel ke katalog'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Produk / Karya <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kain Batik Tulis Mega Mendung Ramah Difabel"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              {/* INPUT TEKS BIASA: Pelaku Usaha / Pengrajin (Bukan dropdown) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pelaku Usaha / Pengrajin Difabel (Isian Teks) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={entrepreneurName}
                  onChange={(e) => setEntrepreneurName(e.target.value)}
                  placeholder="Contoh: Sanggar Batik Difabel Trusmi / Ibu Maryam / Mas Rudi Weru"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Isikan nama pemilik usaha, kelompok, atau sanggar pengrajin difabel pembuat produk ini.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Produk</label>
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Harga (Rp) <span className="text-slate-400 font-normal">(0 jika variatif)</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor WhatsApp Pemesanan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                  placeholder="Contoh: 08123456789 atau 628123456789"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Nomor ini akan langsung dibuka saat pengunjung mengklik tombol pesan WhatsApp.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Produk & Spesifikasi</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Penjelasan keunikan produk, bahan dasar, motif, ukuran, dan estimasi waktu pembuatan..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL Foto Produk</label>
                <input
                  type="text"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
                {image && (
                  <div className="mt-2 relative rounded-xl overflow-hidden h-36 border border-slate-200 bg-slate-100">
                    <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Pratinjau Foto
                    </span>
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
                  className="px-6 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-black rounded-xl shadow-md cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{submitting ? 'Menyimpan...' : editingProduct ? 'Simpan Perubahan' : 'Terbitkan Produk'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
