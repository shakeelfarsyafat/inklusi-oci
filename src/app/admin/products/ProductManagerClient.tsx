'use client';

import React, { useState } from 'react';
import { createProductAction, deleteProductAction } from '@/app/actions/admin-crud';
import {
  Plus,
  Trash2,
  Search,
  X,
  Phone,
  ShoppingBag,
} from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  price?: number | null;
  description: string;
  image: string;
  orderPhone: string;
  entrepreneur: {
    name: string;
    businessName: string;
    location: string;
  };
}

interface EntrepreneurItem {
  id: string;
  name: string;
  businessName: string;
}

export function ProductManagerClient({
  initialProducts,
  entrepreneurs,
}: {
  initialProducts: any[];
  entrepreneurs: EntrepreneurItem[];
}) {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form
  const [name, setName] = useState('');
  const [entrepreneurId, setEntrepreneurId] = useState(entrepreneurs[0]?.id || '');
  const [category, setCategory] = useState('Fashion');
  const [price, setPrice] = useState(150000);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800');
  const [orderPhone, setOrderPhone] = useState('6281234567890');
  const [submitting, setSubmitting] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const res = await createProductAction({
      name,
      slug,
      entrepreneurId,
      category,
      price: Number(price),
      description,
      image,
      orderPhone,
    });

    setSubmitting(false);

    if (res.success && res.product) {
      // Find entrepreneur for local state
      const ent = entrepreneurs.find((e) => e.id === entrepreneurId);
      const newProd: ProductItem = {
        ...(res.product as any),
        entrepreneur: {
          name: ent?.name || 'Pelaku Usaha',
          businessName: ent?.businessName || 'Usaha Binaan',
          location: 'Cirebon',
        },
      };
      setProducts([newProd, ...products]);
      setShowModal(false);
      setName('');
      setDescription('');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus produk ini?')) return;
    setDeletingId(id);
    await deleteProductAction(id);
    setProducts(products.filter((p) => p.id !== id));
    setDeletingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama karya / produk..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="w-full sm:w-auto px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs"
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
                <th className="p-4">Produk</th>
                <th className="p-4">Pelaku Usaha</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Harga</th>
                <th className="p-4">WhatsApp Order</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 max-w-sm">
                    <div className="font-bold text-slate-900">{prod.name}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{prod.description}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-semibold text-slate-900">{prod.entrepreneur.businessName}</div>
                    <div className="text-[11px] text-slate-400">{prod.entrepreneur.name}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-bold text-[10px]">
                      {prod.category}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap font-bold text-slate-900">
                    {prod.price ? `Rp ${prod.price.toLocaleString('id-ID')}` : '-'}
                  </td>
                  <td className="p-4 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                    +{prod.orderPhone}
                  </td>
                  <td className="p-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(prod.id)}
                      disabled={deletingId === prod.id}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus Produk"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Create Product */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Tambah Produk UMKM Binaan</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Produk / Karya</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Tas Anyaman Bambu Cirebonan"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pelaku Usaha / Perajin</label>
                  <select
                    value={entrepreneurId}
                    onChange={(e) => setEntrepreneurId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  >
                    {entrepreneurs.map((ent) => (
                      <option key={ent.id} value={ent.id}>
                        {ent.businessName} ({ent.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="Kuliner">Kuliner</option>
                    <option value="Kerajinan">Kerajinan</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Jasa">Jasa</option>
                    <option value="Produk Kreatif">Produk Kreatif</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Harga (Rp)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Pemesanan</label>
                  <input
                    type="text"
                    required
                    value={orderPhone}
                    onChange={(e) => setOrderPhone(e.target.value)}
                    placeholder="6281234567890"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL Foto Produk</label>
                <input
                  type="url"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Produk</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl disabled:opacity-50"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
