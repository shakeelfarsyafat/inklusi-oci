'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAccessibility } from '@/context/AccessibilityContext';
import {
  Home,
  Info,
  Target,
  BookOpen,
  Newspaper,
  HeartHandshake,
  Camera,
  PhoneCall,
  Menu,
  X,
  Eye,
  Layers,
  ChevronDown,
  FileText,
  MapPin,
  Users,
  ArrowRight,
  Phone,
  Sparkles,
} from 'lucide-react';

const MAIN_NAV = [
  { label: 'Beranda', href: '/', icon: Home },
  { label: 'Tentang', href: '/tentang', icon: Info },
  { label: 'Program', href: '/program', icon: Target },
  { label: 'Artikel', href: '/pengetahuan', icon: BookOpen },
  { label: 'Berita', href: '/berita', icon: Newspaper },
];

const LAYANAN_DROPDOWN = [
  {
    title: 'Posko Aspirasi',
    href: '/layanan/aspirasi',
    icon: FileText,
    desc: 'Sampaikan aduan & pantau tiket pelacakan',
    badge: 'Tiket Terbuka',
    badgeClass: 'bg-[#0F766E]/10 text-[#0F766E]',
  },
  {
    title: 'Pendampingan Kasus',
    href: '/layanan/pendampingan',
    icon: HeartHandshake,
    desc: 'Bantuan hukum, sosial & asesmen privat',
    badge: 'Pro Bono',
    badgeClass: 'bg-[#F4B942]/20 text-[#855404]',
  },
  {
    title: 'Peta Inklusi Fasilitas Publik',
    href: '/layanan/peta',
    icon: MapPin,
    desc: 'Direktori tempat & sarana ramah disabilitas',
    badge: 'Cirebon',
    badgeClass: 'bg-[#2563EB]/10 text-[#2563EB]',
  },
  {
    title: 'Kontribusi & Kemitraan',
    href: '/layanan/kontribusi',
    icon: Users,
    desc: 'Relawan Inklusi, Donasi & Sinergi Lembaga',
    badge: 'Partisipasi',
    badgeClass: 'bg-[#0F766E]/10 text-[#0F766E]',
  },
];

export function Header() {
  const pathname = usePathname();
  const { setIsToolbarOpen } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside desktop dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isLayananActive =
    pathname.startsWith('/layanan') ||
    pathname.startsWith('/advokasi') ||
    pathname === '/peta' ||
    pathname === '/relawan' ||
    pathname === '/donasi' ||
    pathname === '/kolaborasi';

  return (
    <>
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Lewati ke Konten Utama (Skip to Content)
      </a>

      {/* Primary Top Header Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white/95 backdrop-blur-md ${
          scrolled ? 'shadow-md border-b border-slate-200/80' : 'border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo & Name */}
            <Link
              href="/"
              className="flex items-center space-x-3 group rounded-2xl p-1 focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
              aria-label="Oemah Cherbon Inklusi - Beranda"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#0F766E] flex items-center justify-center text-white shadow-md shadow-[#0F766E]/20 group-hover:scale-105 transition-transform">
                <span className="font-black text-xl tracking-tight">OCI</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-[#172033] text-base sm:text-lg leading-tight tracking-tight">
                  Oemah Cherbon Inklusi
                </span>
                <span className="text-xs text-[#0F766E] font-bold tracking-wide hidden sm:block">
                  Membangun Cirebon yang Inklusif
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Navigasi Utama">
              {MAIN_NAV.map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      isActive
                        ? 'text-[#0F766E] bg-[#0F766E]/10 font-extrabold shadow-2xs'
                        : 'text-[#172033]/80 hover:text-[#0F766E] hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0F766E]' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              {/* Layanan Dropdown Button (Desktop) */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onMouseEnter={() => setDropdownOpen(true)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    isLayananActive || dropdownOpen
                      ? 'text-[#0F766E] bg-[#0F766E]/10 font-extrabold shadow-2xs'
                      : 'text-[#172033]/80 hover:text-[#0F766E] hover:bg-slate-50'
                  }`}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <Layers className={`w-3.5 h-3.5 ${isLayananActive ? 'text-[#0F766E]' : 'text-slate-400'}`} />
                  <span>Layanan</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180 text-[#0F766E]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {/* Dropdown Menu Box */}
                {dropdownOpen && (
                  <div
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute right-0 sm:left-0 sm:right-auto mt-2 w-84 bg-[#FFFFFF] rounded-3xl shadow-2xl border border-slate-200/90 p-3 z-50 animate-in fade-in-50 zoom-in-95 duration-150"
                  >
                    <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Layanan & Inklusi OCI
                      </span>
                      <Link
                        href="/layanan"
                        className="text-[11px] font-black text-[#0F766E] hover:text-[#0b5953] flex items-center"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <span>Semua Layanan</span>
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </div>

                    <div className="py-2 space-y-1">
                      {LAYANAN_DROPDOWN.map((item) => {
                        const Icon = item.icon;
                        const isSubActive = pathname === item.href;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setDropdownOpen(false)}
                            className={`flex items-start space-x-3 p-2.5 rounded-2xl transition-all ${
                              isSubActive
                                ? 'bg-[#0F766E]/10 text-[#172033]'
                                : 'hover:bg-slate-50 text-[#172033]'
                            }`}
                          >
                            <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#0F766E] shrink-0 mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-[#172033] truncate">
                                  {item.title}
                                </span>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${item.badgeClass}`}>
                                  {item.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#52607a] line-clamp-1 mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/galeri"
                className={`flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                  pathname === '/galeri'
                    ? 'text-[#0F766E] bg-[#0F766E]/10 font-extrabold shadow-2xs'
                    : 'text-[#172033]/80 hover:text-[#0F766E] hover:bg-slate-50'
                }`}
              >
                <Camera className={`w-3.5 h-3.5 ${pathname === '/galeri' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
                <span>Galeri</span>
              </Link>

              <Link
                href="/kontak"
                className={`flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                  pathname === '/kontak'
                    ? 'text-[#0F766E] bg-[#0F766E]/10 font-extrabold shadow-2xs'
                    : 'text-[#172033]/80 hover:text-[#0F766E] hover:bg-slate-50'
                }`}
              >
                <PhoneCall className={`w-3.5 h-3.5 ${pathname === '/kontak' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
                <span>Kontak</span>
              </Link>
            </nav>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-3 text-[#172033] hover:text-[#0F766E] hover:bg-slate-100 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-[#2563EB] transition-all cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu Utama'}
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-[#0F766E]" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Modern Fullscreen Mobile Navigation Drawer (Rendered OUTSIDE <header> to avoid containing block entrapment) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-20 z-[9990] bg-[#172033]/70 backdrop-blur-sm flex flex-col justify-start overflow-hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mobile"
          onClick={() => setMobileMenuOpen(false)}
        >
          {/* Drawer Container (Clicking inside stops propagation) */}
          <div
            className="bg-[#FFFFFF] rounded-b-3xl shadow-2xl p-5 border-b border-slate-200 space-y-4 max-h-[calc(100vh-5.5rem)] overflow-y-auto w-full animate-in slide-in-from-top-5 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Primary Fast Links Grid */}
            <div className="space-y-1">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-2 mb-1">
                Menu Utama
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <Home className={`w-4 h-4 ${pathname === '/' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Beranda</span>
                </Link>

                <Link
                  href="/tentang"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/tentang'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <Info className={`w-4 h-4 ${pathname === '/tentang' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Tentang</span>
                </Link>

                <Link
                  href="/program"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/program'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <Target className={`w-4 h-4 ${pathname === '/program' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Program</span>
                </Link>

                <Link
                  href="/pengetahuan"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/pengetahuan' || pathname === '/artikel'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <BookOpen className={`w-4 h-4 ${pathname === '/pengetahuan' || pathname === '/artikel' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Artikel</span>
                </Link>

                <Link
                  href="/berita"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/berita'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <Newspaper className={`w-4 h-4 ${pathname === '/berita' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Berita</span>
                </Link>

                <Link
                  href="/galeri"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-2.5 p-3 rounded-2xl text-xs font-bold transition-all ${
                    pathname === '/galeri'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  <Camera className={`w-4 h-4 ${pathname === '/galeri' ? 'text-white' : 'text-[#0F766E]'}`} />
                  <span>Galeri</span>
                </Link>
              </div>

              {/* Full Width Kontak Button */}
              <Link
                href="/kontak"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-center space-x-2 w-full p-3 mt-2 rounded-2xl text-xs font-bold transition-all ${
                  pathname === '/kontak'
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                }`}
              >
                <PhoneCall className={`w-4 h-4 ${pathname === '/kontak' ? 'text-white' : 'text-[#0F766E]'}`} />
                <span>Kontak & Sekretariat OCI</span>
              </Link>
            </div>

            {/* Mobile Layanan Accordion Section */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div
                onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
                className="flex items-center justify-between px-2 py-2 rounded-xl bg-slate-50 cursor-pointer text-[#172033]"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#0F766E]">
                    Layanan Inklusi OCI
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                    mobileLayananOpen ? 'rotate-180 text-[#0F766E]' : ''
                  }`}
                />
              </div>

              {mobileLayananOpen && (
                <div className="space-y-1.5 pt-1">
                  {LAYANAN_DROPDOWN.map((item) => {
                    const Icon = item.icon;
                    const isSubActive = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                          isSubActive
                            ? 'bg-[#0F766E]/10 text-[#0F766E] border-2 border-[#0F766E]/30'
                            : 'bg-[#F8FAF7] text-[#172033] hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <Icon className="w-4 h-4 text-[#0F766E] shrink-0" />
                          <span>{item.title}</span>
                        </div>
                        <span className={`text-[9px] px-2 py-0.5 rounded-md font-black ${item.badgeClass}`}>
                          {item.badge}
                        </span>
                      </Link>
                    );
                  })}

                    <Link
                      href="/layanan"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-center py-2.5 text-xs font-black text-[#0F766E] hover:text-[#0b5953] bg-[#0F766E]/5 rounded-xl mt-1"
                    >
                      Buka Ringkasan Seluruh Layanan ➔
                    </Link>
                </div>
              )}
            </div>

            {/* Mobile Quick Action Hotline */}
            <div className="p-4 bg-gradient-to-r from-[#0F766E] to-[#172033] rounded-2xl text-white flex items-center justify-between text-xs shadow-md">
              <div className="space-y-0.5">
                <div className="font-bold flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
                  <span>Hotline Bantuan & Konsultasi</span>
                </div>
                <div className="text-[11px] text-teal-200">Sekretariat OCI Kabupaten Cirebon</div>
              </div>
              <a
                href="https://wa.me/6282123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] rounded-xl font-black text-xs shadow-xs flex items-center space-x-1"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Persistent Accessibility Widget */}
      <aside aria-label="Aksesibilitas Cepat">
        <button
          type="button"
          onClick={() => setIsToolbarOpen(true)}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[9980] flex items-center space-x-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-extrabold rounded-2xl shadow-xl shadow-[#0F766E]/30 border-2 border-[#F4B942]/70 hover:scale-105 transition-all group focus:outline-hidden focus:ring-4 focus:ring-[#2563EB] cursor-pointer"
          aria-label="Buka Pengaturan Aksesibilitas"
          title="Buka Pengaturan Aksesibilitas"
        >
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-[#0b5953] flex items-center justify-center text-[#F4B942] group-hover:scale-110 transition-transform">
            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="tracking-wide">Aksesibilitas</span>
        </button>
      </aside>
    </>
  );
}
