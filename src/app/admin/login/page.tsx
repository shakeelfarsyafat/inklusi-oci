'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/app/actions/admin-auth';
import {
  Lock,
  Mail,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  X,
} from 'lucide-react';

interface Toast {
  type: 'success' | 'error';
  title: string;
  message: string;
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@oci.org');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast(null);
    setLoading(true);

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    const res = await loginAction(formData);

    if (res.error) {
      setLoading(false);
      setToast({
        type: 'error',
        title: 'Gagal Masuk',
        message: res.error || 'Email atau kata sandi tidak sesuai.',
      });
    } else {
      setToast({
        type: 'success',
        title: 'Login Berhasil!',
        message: 'Otorisasi disetujui. Mengalihkan ke dashboard...',
      });
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Top Right Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] max-w-md w-full animate-in slide-in-from-top-5 duration-300">
          <div
            className={`p-4 rounded-2xl shadow-2xl border flex items-start justify-between space-x-3 backdrop-blur-md ${
              toast.type === 'success'
                ? 'bg-[#0F766E] text-white border-teal-400'
                : 'bg-red-600 text-white border-red-400'
            }`}
          >
            <div className="flex items-start space-x-3">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider">{toast.title}</h4>
                <p className="text-xs text-slate-100 mt-0.5 leading-relaxed">{toast.message}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-white/80 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0F766E]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#F4B942]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3 relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#0b5953] flex items-center justify-center text-white font-black text-2xl mx-auto shadow-xl">
          OCI
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Portal Administrasi OCI
        </h1>
        <p className="text-xs text-slate-400">
          Sistem Manajemen Konten, Program, Advokasi, dan Tata Kelola Organisasi
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-white py-8 px-6 shadow-2xl rounded-3xl sm:px-10 border border-slate-100 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Akun Administrator
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@oci.org"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#0b5953] text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? <span>Memverifikasi...</span> : <span>Masuk ke Dashboard</span>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
