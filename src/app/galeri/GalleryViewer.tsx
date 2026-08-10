'use client';

import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface GalleryItem {
  id: string;
  title?: string | null;
  imageUrl: string;
  caption?: string | null;
}

interface Album {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: Date;
  location: string;
  coverImage: string;
  items: GalleryItem[];
}

export function GalleryViewer({ albums }: { albums: Album[] }) {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(albums[0]?.id || '');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentAlbum = albums.find((a) => a.id === selectedAlbumId) || albums[0];
  const allPhotos = currentAlbum?.items || [];

  return (
    <div className="space-y-10">
      {/* Album Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {albums.map((album) => {
          const isActive = album.id === currentAlbum?.id;
          return (
            <button
              key={album.id}
              type="button"
              onClick={() => setSelectedAlbumId(album.id)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/25 scale-105'
                  : 'bg-white border border-slate-200 text-[#172033] hover:bg-slate-100'
              }`}
            >
              {album.title}
            </button>
          );
        })}
      </div>

      {currentAlbum && (
        <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          {/* Album Info */}
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center space-x-3 text-xs text-[#0F766E] font-bold">
              <span className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-[#2563EB]" />
                {new Date(currentAlbum.date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1 text-[#0F766E]" />
                {currentAlbum.location}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#172033]">{currentAlbum.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{currentAlbum.description}</p>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            {allPhotos.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-100 cursor-pointer shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(idx);
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title || 'Foto dokumentasi'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                  <h4 className="text-xs font-bold leading-snug">{item.title}</h4>
                  {item.caption && <p className="text-[11px] text-slate-200 mt-0.5 line-clamp-1">{item.caption}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxIndex !== null && allPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9995] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-150"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup Foto"
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden max-h-[75vh] bg-black">
              <img
                src={allPhotos[lightboxIndex].imageUrl}
                alt={allPhotos[lightboxIndex].title || 'Foto'}
                className="max-h-[75vh] w-auto object-contain mx-auto rounded-xl"
              />
            </div>

            {/* Caption */}
            <div className="w-full text-center mt-4 text-white space-y-1">
              <h3 className="text-sm font-bold">{allPhotos[lightboxIndex].title}</h3>
              {allPhotos[lightboxIndex].caption && (
                <p className="text-xs text-slate-300 max-w-xl mx-auto">{allPhotos[lightboxIndex].caption}</p>
              )}
            </div>

            {/* Navigation Arrows */}
            {allPhotos.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : allPhotos.length - 1))
                  }
                  aria-label="Foto Sebelumnya"
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() =>
                    setLightboxIndex((prev) => (prev !== null && prev < allPhotos.length - 1 ? prev + 1 : 0))
                  }
                  aria-label="Foto Berikutnya"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
