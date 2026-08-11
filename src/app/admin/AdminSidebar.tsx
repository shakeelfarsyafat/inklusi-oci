'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AuthSessionUser } from '@/lib/types';
import { handleLogoutAction } from '@/app/actions/admin-auth';
import {
  LayoutDashboard,
  Newspaper,
  BookOpen,
  Calendar,
  ShoppingBag,
  HeartHandshake,
  Users,
  FileText,
  Settings,
  Camera,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

interface Props {
  user: AuthSessionUser;
}

export function AdminSidebar({ user }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Clean flat list of menu items without small section title headers
  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Berita & Warta', href: '/admin/berita', icon: Newspaper },
    { label: 'Artikel Pengetahuan', href: '/admin/artikel', icon: BookOpen },
    { label: 'Program Inklusi', href: '/admin/programs', icon: Calendar },
    { label: 'Karya & Produk', href: '/admin/products', icon: ShoppingBag },
    { label: 'Galeri & Visual Hero', href: '/admin/galeri', icon: Camera },
    { label: 'Aspirasi Masuk', href: '/admin/aspirasi', icon: FileText },
    { label: 'Pendampingan Kasus', href: '/admin/pendampingan', icon: HeartHandshake },
    { label: 'Pendaftar Relawan', href: '/admin/volunteers', icon: Users },
    { label: 'Pengaturan Organisasi', href: '/admin/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center font-bold text-sm">
            OCI
          </div>
          <span className="font-bold text-sm">Admin OCI</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-300 hover:text-white rounded-lg bg-slate-800 cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col justify-between border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand Logo Header */}
        <div className="p-5">
          <Link href="/admin" className="flex items-center space-x-3 pb-2 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#0b5953] flex items-center justify-center text-white font-black text-lg shadow-md">
              OCI
            </div>
            <div>
              <div className="font-extrabold text-sm text-white">Dashboard OCI</div>
              <div className="text-[10px] text-teal-400 font-semibold">Kabupaten Cirebon</div>
            </div>
          </Link>
        </div>

        {/* Clean Flat Navigation Menu */}
        <nav className="flex-1 overflow-y-auto px-4 space-y-1.5 py-2 text-xs" aria-label="Menu Admin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center space-x-3 px-3.5 py-3 rounded-xl font-bold transition-all ${
                  isActive
                    ? 'bg-[#0F766E] text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom External Website Link */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>
    </>
  );
}
