'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

interface Props {
  programsByCategory: { name: string; count: number }[];
  aspirasiByStatus: { name: string; count: number }[];
  assistanceByStatus: { name: string; count: number }[];
  umkmByCategory: { name: string; count: number }[];
}

const COLORS = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#10b981', '#f43f5e'];

export function AdminDashboardCharts({
  programsByCategory,
  aspirasiByStatus,
  assistanceByStatus,
  umkmByCategory,
}: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* 1. Aspirasi by Status */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Status Aspirasi Publik</h3>
          <p className="text-xs text-slate-500">Distribusi tahapan penanganan laporan aspirasi</p>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={aspirasiByStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#0f766e" radius={[8, 8, 0, 0]} name="Jumlah Kasus" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Assistance by Status */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Status Pendampingan Layanan</h3>
          <p className="text-xs text-slate-500">Tahapan pendampingan hukum & sosial difabel</p>
        </div>
        <div className="h-64 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assistanceByStatus}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={5}
                dataKey="count"
                nameKey="name"
                label={({ name, percent }) => `${name} (${((percent || 0) * 100).toFixed(0)}%)`}
              >
                {assistanceByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Program by Category */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Program Berdasarkan Kategori</h3>
          <p className="text-xs text-slate-500">Sebaran fokus pilar program OCI</p>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={programsByCategory} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#d97706" radius={[0, 8, 8, 0]} name="Jumlah Program" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. UMKM by Category */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Produk UMKM per Kategori</h3>
          <p className="text-xs text-slate-500">Sebaran produk wirausaha difabel binaan</p>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={umkmByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} name="Jumlah Produk" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
