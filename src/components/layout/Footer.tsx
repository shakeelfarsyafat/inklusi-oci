'use client';

import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Mail,
  Phone,
  Heart,
  Shield,
  Eye,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#172033] text-white border-t border-slate-800" role="contentinfo">
      {/* Top Banner Accent with brand colors: #0F766E, #2563EB, #F4B942 */}
      <div className="bg-gradient-to-r from-[#0F766E] via-[#2563EB] to-[#F4B942] h-1.5 w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white font-black text-xl shadow-md">
                OCI
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Oemah Cherbon Inklusi
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Organisasi pemberdayaan, pendampingan, dan advokasi pemenuhan hak penyandang disabilitas di Kabupaten Cirebon untuk mewujudkan ruang hidup yang setara, mandiri, dan berkeadilan.
            </p>
            <div className="pt-2 text-xs text-[#F4B942] font-bold flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#F4B942]" />
              <span>Bersama Mendorong Kesetaraan & Pemenuhan Hak</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-4">
              Jelajahi
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/tentang" className="hover:text-[#F4B942] transition-colors">
                  Tentang OCI & Profil
                </Link>
              </li>
              <li>
                <Link href="/program" className="hover:text-[#F4B942] transition-colors">
                  Katalog Program
                </Link>
              </li>
              <li>
                <Link href="/kegiatan" className="hover:text-[#F4B942] transition-colors">
                  Agenda & Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/karya" className="hover:text-[#F4B942] transition-colors">
                  Karya & UMKM Difabel
                </Link>
              </li>
              <li>
                <Link href="/pengetahuan" className="hover:text-[#F4B942] transition-colors">
                  Artikel & Pengetahuan
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-[#F4B942] transition-colors">
                  Pusat Layanan & Peta Inklusi
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan & Aksi */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-4">
              Layanan & Aksi
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/layanan/aspirasi" className="hover:text-[#F4B942] transition-colors flex items-center">
                  Posko Aspirasi Publik <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70" />
                </Link>
              </li>
              <li>
                <Link href="/layanan/pendampingan" className="hover:text-[#F4B942] transition-colors flex items-center">
                  Pengajuan Pendampingan <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70" />
                </Link>
              </li>
              <li>
                <Link href="/layanan/peta" className="hover:text-[#F4B942] transition-colors flex items-center">
                  Peta Inklusi Fasilitas <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70" />
                </Link>
              </li>
              <li>
                <Link href="/layanan/kontribusi" className="hover:text-[#F4B942] transition-colors flex items-center">
                  Kontribusi & Relawan <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70" />
                </Link>
              </li>
              <li>
                <Link href="/regulasi" className="hover:text-[#F4B942] transition-colors">
                  Regulasi & Kebijakan
                </Link>
              </li>
              <li>
                <Link href="/transparansi" className="hover:text-[#F4B942] transition-colors">
                  Laporan Transparansi
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak & Sekretariat */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-4">
              Sekretariat
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#F4B942] shrink-0 mt-1" />
                <span>Jl. R. Dewi Sartika No. 18, Sumber, Kab. Cirebon, Jawa Barat 45611</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href="https://wa.me/6282123456789" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4B942]">
                  +62 821-2345-6789
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href="mailto:halo@oemahcherboninklusi.org" className="hover:text-[#F4B942]">
                  halo@oemahcherboninklusi.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Accessibility Statement Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © 2026 Oemah Cherbon Inklusi (OCI). Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/accessibility" className="hover:text-[#F4B942] flex items-center space-x-1">
              <Eye className="w-3.5 h-3.5 text-[#F4B942]" />
              <span>Pernyataan Aksesibilitas</span>
            </Link>
            <Link href="/privacy" className="hover:text-[#F4B942]">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-[#F4B942]">
              Syarat & Ketentuan
            </Link>
            <Link href="/admin/login" className="hover:text-[#0F766E] text-slate-500 font-bold">
              Portal Pengurus
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
