'use client';

import React, { useState } from 'react';
import { updateAssistanceStatusAction } from '@/app/actions/admin-crud';
import { createWhatsAppLink } from '@/lib/whatsapp';
import {
  Search,
  CheckCircle2,
  MapPin,
  Phone,
  Lock,
  X,
  HeartHandshake,
} from 'lucide-react';

interface AssistanceItem {
  id: string;
  ticketCode: string;
  name: string;
  email?: string | null;
  phone: string;
  location: string;
  disabilityType?: string | null;
  needsCategory: string;
  description: string;
  status: string;
  adminNotes?: string | null;
  assignedTo?: string | null;
  createdAt: Date;
}

const STATUS_BADGES: Record<string, string> = {
  SUBMITTED: 'bg-blue-100 text-blue-800 border-blue-200',
  VERIFIED: 'bg-amber-100 text-amber-800 border-amber-200',
  PROCESSING: 'bg-purple-100 text-purple-800 border-purple-200',
  ASSISTING: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  COMPLETED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export function AssistanceManagerClient({ initialRequests }: { initialRequests: AssistanceItem[] }) {
  const [requests, setRequests] = useState<AssistanceItem[]>(initialRequests);
  const [search, setSearch] = useState('');
  const [selectedReq, setSelectedReq] = useState<AssistanceItem | null>(null);
  const [status, setStatus] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const filtered = requests.filter((r) =>
    r.ticketCode.toLowerCase().includes(search.toLowerCase()) ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.needsCategory.toLowerCase().includes(search.toLowerCase()) ||
    r.location.toLowerCase().includes(search.toLowerCase())
  );

  const openUpdateModal = (req: AssistanceItem) => {
    setSelectedReq(req);
    setStatus(req.status);
    setAdminNotes(req.adminNotes || '');
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReq) return;
    setUpdating(true);

    const res = await updateAssistanceStatusAction(selectedReq.id, status, adminNotes);
    setUpdating(false);

    if (res.success && res.req) {
      setRequests(
        requests.map((r) =>
          r.id === selectedReq.id ? { ...r, status, adminNotes } : r
        )
      );
      setSelectedReq(null);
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
            placeholder="Cari nomor tiket, nama, ragam, wilayah..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
          />
        </div>
      </div>

      {/* Assistance Requests Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Tiket & Pemohon</th>
                <th className="p-4">Kebutuhan & Disabilitas</th>
                <th className="p-4">Deskripsi Permohonan</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Tindak Lanjut & Kontak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400 font-medium">
                    Tidak ada data permohonan pendampingan yang cocok.
                  </td>
                </tr>
              ) : (
                filtered.map((req) => {
                  const waUrl = createWhatsAppLink(
                    req.phone,
                    `Halo ${req.name}, kami dari Tim Pendampingan Oemah Cherbon Inklusi (OCI) terkait permohonan pendampingan Anda (Kode Tiket: ${req.ticketCode}) perihal ${req.needsCategory}. Kami ingin mengonfirmasi jadwal dan teknis pendampingan...`
                  );

                  return (
                    <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 whitespace-nowrap">
                        <div className="font-mono font-bold text-[#0F766E]">{req.ticketCode}</div>
                        <div className="font-bold text-slate-900 mt-0.5">{req.name}</div>
                        <div className="text-[11px] text-slate-400">{req.phone}</div>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-900 font-bold text-[10px]">
                          {req.needsCategory}
                        </span>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {req.disabilityType || 'Penyandang Disabilitas'} • {req.location}
                        </div>
                      </td>
                      <td className="p-4 max-w-xs">
                        <p className="line-clamp-2 leading-relaxed text-slate-700">{req.description}</p>
                        {req.adminNotes && (
                          <div className="mt-1.5 text-[11px] text-[#0F766E] bg-[#0F766E]/10 p-1.5 rounded-lg font-medium">
                            <span className="font-bold">Catatan Pendamping:</span> {req.adminNotes}
                          </div>
                        )}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border ${
                            STATUS_BADGES[req.status] || 'bg-slate-100'
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-right space-x-2">
                        {/* Tombol WhatsApp */}
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all inline-flex items-center space-x-1.5 shadow-xs"
                          title="Hubungi Pemohon via WhatsApp"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Chat WA</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => openUpdateModal(req)}
                          className="px-3 py-1.5 bg-[#0F766E]/10 hover:bg-[#0F766E] text-[#0F766E] hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                        >
                          Update Kasus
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

      {/* Modal Update Status Pendampingan */}
      {selectedReq && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Perbarui Status Pendampingan</h2>
                <span className="font-mono text-xs text-[#0F766E] font-bold">{selectedReq.ticketCode}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReq(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Client Info & WhatsApp Quick Action */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{selectedReq.name}</div>
                  <div className="text-slate-500 font-mono">{selectedReq.phone}</div>
                </div>
                <a
                  href={createWhatsAppLink(
                    selectedReq.phone,
                    `Halo ${selectedReq.name}, kami dari Tim Pendampingan OCI mengenai permohonan pendampingan Anda (Kode Tiket: ${selectedReq.ticketCode})...`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center space-x-1 shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Hubungi WA</span>
                </a>
              </div>
              <div className="pt-2 border-t border-slate-200/60 text-slate-600">
                <span className="font-semibold text-slate-700">Kebutuhan: </span>
                {selectedReq.needsCategory} ({selectedReq.disabilityType || 'Difabel'}) • {selectedReq.location}
              </div>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Status Penanganan</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E]"
                >
                  <option value="SUBMITTED">SUBMITTED (Diajukan)</option>
                  <option value="VERIFIED">VERIFIED (Diverifikasi)</option>
                  <option value="PROCESSING">PROCESSING (Dalam Pemrosesan)</option>
                  <option value="ASSISTING">ASSISTING (Dalam Pendampingan Aktif)</option>
                  <option value="COMPLETED">COMPLETED (Selesai)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Internal Tim Pendampingan</label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Catatan pendampingan, fasilitator yang bertugas, koordinasi lapangan..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F766E] leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setSelectedReq(null)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="px-5 py-2.5 bg-[#0F766E] hover:bg-[#0b5953] text-white text-xs font-bold rounded-xl disabled:opacity-50 cursor-pointer shadow-md"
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
