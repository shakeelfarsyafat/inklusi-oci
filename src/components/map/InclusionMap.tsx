'use client';

import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  Filter,
  Search,
  Check,
  Building2,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  ExternalLink,
  Phone,
  ShieldCheck,
} from 'lucide-react';

export interface InclusionPlaceItem {
  id: string;
  name: string;
  category: string;
  address: string;
  district: string;
  phone?: string | null;
  website?: string | null;
  hasRamp: boolean;
  hasAccessibleToilet: boolean;
  hasGuidingBlock: boolean;
  hasSignLanguage: boolean;
  hasDisabledParking: boolean;
  notes?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  isVerified: boolean;
}

interface Props {
  places: InclusionPlaceItem[];
}

const CATEGORIES = [
  'Semua Kategori',
  'Layanan Publik',
  'Kesehatan',
  'Pendidikan',
  'Wisata & Budaya',
  'UMKM',
];

export function InclusionMap({ places }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRamp, setFilterRamp] = useState(false);
  const [filterToilet, setFilterToilet] = useState(false);
  const [filterGuiding, setFilterGuiding] = useState(false);
  const [filterSign, setFilterSign] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<InclusionPlaceItem | null>(places[0] || null);

  const filteredPlaces = places.filter((item) => {
    const matchCategory = selectedCategory === 'Semua Kategori' || item.category === selectedCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.district.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRamp = !filterRamp || item.hasRamp;
    const matchToilet = !filterToilet || item.hasAccessibleToilet;
    const matchGuiding = !filterGuiding || item.hasGuidingBlock;
    const matchSign = !filterSign || item.hasSignLanguage;

    return matchCategory && matchSearch && matchRamp && matchToilet && matchGuiding && matchSign;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Kesehatan':
        return Stethoscope;
      case 'Pendidikan':
        return GraduationCap;
      case 'UMKM':
      case 'Wisata & Budaya':
        return ShoppingBag;
      default:
        return Building2;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Filter Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari lokasi, kecamatan di Cirebon..."
              aria-label="Cari lokasi atau fasilitas inklusif"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Category Selector */}
          <div className="md:col-span-4 flex items-center space-x-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter berdasarkan kategori lokasi"
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center justify-end text-xs text-slate-500 font-semibold">
            <span>Ditemukan {filteredPlaces.length} Fasilitas</span>
          </div>
        </div>

        {/* Feature Checkboxes */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-500 font-semibold mr-1 flex items-center">
            <Filter className="w-3.5 h-3.5 mr-1 text-teal-600" /> Fasilitas Aksesibel:
          </span>
          <button
            type="button"
            onClick={() => setFilterRamp(!filterRamp)}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
              filterRamp ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ♿ Ram Kursi Roda {filterRamp && '✓'}
          </button>
          <button
            type="button"
            onClick={() => setFilterToilet(!filterToilet)}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
              filterToilet ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🚻 Toilet Difabel {filterToilet && '✓'}
          </button>
          <button
            type="button"
            onClick={() => setFilterGuiding(!filterGuiding)}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
              filterGuiding ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🟡 Guiding Block {filterGuiding && '✓'}
          </button>
          <button
            type="button"
            onClick={() => setFilterSign(!filterSign)}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
              filterSign ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🤟 Juru Bahasa Isyarat {filterSign && '✓'}
          </button>
        </div>
      </div>

      {/* Main Map & Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Scrollable Directory List */}
        <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {filteredPlaces.length === 0 ? (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
              <MapPin className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-700">Tidak ada fasilitas yang cocok</div>
              <p className="text-xs text-slate-500">Coba ubah kata kunci atau hapus filter aksesibilitas.</p>
            </div>
          ) : (
            filteredPlaces.map((place) => {
              const isSelected = selectedPlace?.id === place.id;
              const Icon = getCategoryIcon(place.category);

              return (
                <div
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'bg-teal-50/90 border-teal-600 ring-2 ring-teal-500/20 shadow-sm'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedPlace(place);
                    }
                  }}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div
                        className={`p-2.5 rounded-xl shrink-0 ${
                          isSelected ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-xs font-semibold text-teal-800 uppercase tracking-wide">
                            {place.category}
                          </span>
                          {place.isVerified && (
                            <span className="inline-flex items-center text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                              <ShieldCheck className="w-3 h-3 mr-0.5 text-emerald-600" /> Terverifikasi OCI
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 leading-snug mt-0.5">
                          {place.name}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-1 flex items-center">
                          <MapPin className="w-3 h-3 mr-1 text-slate-400 shrink-0" />
                          {place.district}, Cirebon
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Accessibility badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100/80 text-[11px]">
                    {place.hasRamp && (
                      <span className="px-2 py-0.5 rounded-md bg-teal-100/70 text-teal-900 font-medium">
                        ♿ Ram Kursi Roda
                      </span>
                    )}
                    {place.hasAccessibleToilet && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-100/70 text-blue-900 font-medium">
                        🚻 Toilet Difabel
                      </span>
                    )}
                    {place.hasGuidingBlock && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-900 font-medium">
                        🟡 Guiding Block
                      </span>
                    )}
                    {place.hasSignLanguage && (
                      <span className="px-2 py-0.5 rounded-md bg-purple-100/70 text-purple-900 font-medium">
                        🤟 Juru Bahasa Isyarat
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Interactive Selected Place Detail Card & Visual Map Teaser */}
        <div className="lg:col-span-7 space-y-4">
          {selectedPlace ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-6">
              {/* Top Banner Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                      {selectedPlace.category}
                    </span>
                    {selectedPlace.isVerified && (
                      <span className="inline-flex items-center text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Fasilitas Terverifikasi
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                    {selectedPlace.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-teal-600 shrink-0" />
                    {selectedPlace.address}
                  </p>
                </div>

                <div className="shrink-0 flex items-center space-x-2">
                  {selectedPlace.phone && (
                    <a
                      href={`tel:${selectedPlace.phone}`}
                      className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
                      title="Hubungi Fasilitas"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                  {selectedPlace.website && (
                    <a
                      href={selectedPlace.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl transition-colors"
                      title="Kunjungi Website"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Verified Accessibility Checklist */}
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Kelayakan Aksesibilitas Terdata:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border flex items-center space-x-3 ${
                    selectedPlace.hasRamp ? 'bg-teal-50/70 border-teal-200 text-teal-900' : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                  }`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                      selectedPlace.hasRamp ? 'bg-teal-700 text-white' : 'bg-slate-300 text-white'
                    }`}>
                      ♿
                    </div>
                    <span className="text-xs font-bold">Ram Kursi Roda</span>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center space-x-3 ${
                    selectedPlace.hasAccessibleToilet ? 'bg-blue-50/70 border-blue-200 text-blue-900' : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                  }`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                      selectedPlace.hasAccessibleToilet ? 'bg-blue-700 text-white' : 'bg-slate-300 text-white'
                    }`}>
                      🚻
                    </div>
                    <span className="text-xs font-bold">Toilet Khusus Difabel</span>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center space-x-3 ${
                    selectedPlace.hasGuidingBlock ? 'bg-amber-50/70 border-amber-200 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                  }`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                      selectedPlace.hasGuidingBlock ? 'bg-amber-600 text-white' : 'bg-slate-300 text-white'
                    }`}>
                      🟡
                    </div>
                    <span className="text-xs font-bold">Guiding Block Tactile</span>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center space-x-3 ${
                    selectedPlace.hasSignLanguage ? 'bg-purple-50/70 border-purple-200 text-purple-900' : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                  }`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                      selectedPlace.hasSignLanguage ? 'bg-purple-700 text-white' : 'bg-slate-300 text-white'
                    }`}>
                      🤟
                    </div>
                    <span className="text-xs font-bold">Juru Bahasa Isyarat / Frontliner</span>
                  </div>
                </div>
              </div>

              {/* Catatan Khusus */}
              {selectedPlace.notes && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-600 mb-1">Catatan Aksesibilitas Lapangan:</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{selectedPlace.notes}</p>
                </div>
              )}

              {/* Navigasi / Directions Trigger */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Koordinat: {selectedPlace.latitude?.toFixed(4)}, {selectedPlace.longitude?.toFixed(4)}
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    selectedPlace.name + ' ' + selectedPlace.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5 mr-1.5" />
                  Buka Petunjuk Arah di Google Maps
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
              Pilih lokasi di daftar sebelah kiri untuk melihat detail aksesibilitas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
