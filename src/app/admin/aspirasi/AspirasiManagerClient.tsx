'use client';

import React, { useState } from 'react';
import { updateAspirasiStatusAction } from '@/app/actions/admin-crud';
import {
  Search,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Edit2,
  X,
  FileText,
} from 'lucide-react';

interface ReportItem {
  id: string;
  ticketCode: string;
  name: string;
  email?: string | null;
  phone: string;
  location: string;
  category: string;
  description: string;
  isContactable: boolean;
  status: string;
  adminNotes?: string | null;
  createdAt: Date;
}

const STATUS_BADGES: Record<string, string> = {
  RECEIVED: 'bg-blue-100 text-blue-800 border-blue-200',
  VERIFIED: 'bg-amber-100 text-amber-800 border-amber-200',
  IN_PROGRESS: 'bg-purple-100 text-purple-800 border-purple-200',
  RESOLVED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export function AspirasiManagerClient({ initialReports }: { initialReports: ReportItem[] }) {
  const [reports, setReports] = useState<ReportItem[]>(initialReports);
  const [search, setSearch] = useState('');
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const [status, setStatus] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const filtered = reports.filter((r) =>
    r.ticketCode.toLowerCase().includes(search.toLowerCase()) ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  const openUpdateModal = (report: ReportItem) => {
    setSelectedReport(report);
    setStatus(report.status);
    setAdminNotes(report.adminNotes || '');
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;
    setUpdating(true);

    const res = await updateAspirasiStatusAction(selectedReport.id, status, adminNotes);
    setUpdating(false);

    if (res.success && res.report) {
      setReports(
        reports.map((r) =>
          r.id === selectedReport.id ? { ...r, status, adminNotes } : r
        )
      );
      setSelectedReport(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nomor tiket, nama, kategori..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Tiket & Pelapor</th>
                <th className="p-4">Kategori & Wilayah</th>
                <th className="p-4">Deskripsi Aspirasi</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-mono font-bold text-teal-800">{rep.ticketCode}</div>
                    <div className="font-bold text-slate-900 mt-0.5">{rep.name}</div>
                    <div className="text-[11px] text-slate-400">{rep.phone}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-900 font-bold text-[10px]">
                      {rep.category}
                    </span>
                    <div className="text-[11px] text-slate-500 mt-1 flex items-center">
                      <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                      {rep.location}
                    </div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <p className="line-clamp-2 leading-relaxed text-slate-700">{rep.description}</p>
                    {rep.adminNotes && (
                      <div className="mt-1 text-[11px] text-teal-700 bg-teal-50/80 p-1.5 rounded font-medium">
                        Catatan: {rep.adminNotes}
                      </div>
                    )}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border ${STATUS_BADGES[rep.status] || 'bg-slate-100'}`}>
                      {rep.status}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => openUpdateModal(rep)}
                      className="px-3 py-1.5 bg-teal-50 hover:bg-teal-700 text-teal-800 hover:text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      Update Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Update Status */}
      {selectedReport && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Tindak Lanjut Aspirasi</h2>
                <span className="font-mono text-xs text-teal-700 font-bold">{selectedReport.ticketCode}</span>
              </div>
              <button onClick={() => setSelectedReport(null)} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ubah Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                >
                  <option value="RECEIVED">RECEIVED (Diterima)</option>
                  <option value="VERIFIED">VERIFIED (Diverifikasi)</option>
                  <option value="IN_PROGRESS">IN_PROGRESS (Dalam Proses Advokasi)</option>
                  <option value="RESOLVED">RESOLVED (Selesai)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Tim Advokasi (Dapat dilihat pelapor saat cek tiket)</label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Contoh: Telah diaudiensikan bersama Dinas Perhubungan Sumber..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl disabled:opacity-50"
                >
                  {updating ? 'Menyimpan...' : 'Perbarui Status'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
