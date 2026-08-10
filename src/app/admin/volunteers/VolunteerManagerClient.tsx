'use client';

import React, { useState } from 'react';
import { updateVolunteerStatusAction } from '@/app/actions/admin-crud';
import {
  Search,
  Users,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  X,
} from 'lucide-react';

interface VolunteerItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  domicile: string;
  skills: string;
  experience?: string | null;
  interests: string;
  availability: string;
  motivation: string;
  status: string;
  createdAt: Date;
}

const STATUS_BADGES: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-800 border-blue-200',
  VERIFIED: 'bg-amber-100 text-amber-800 border-amber-200',
  ACCEPTED: 'bg-teal-100 text-teal-800 border-teal-200',
  ACTIVE: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  INACTIVE: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function VolunteerManagerClient({ initialVolunteers }: { initialVolunteers: VolunteerItem[] }) {
  const [volunteers, setVolunteers] = useState<VolunteerItem[]>(initialVolunteers);
  const [search, setSearch] = useState('');
  const [selectedVol, setSelectedVol] = useState<VolunteerItem | null>(null);
  const [updating, setUpdating] = useState(false);

  const filtered = volunteers.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.skills.toLowerCase().includes(search.toLowerCase()) ||
    v.domicile.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(true);
    const res = await updateVolunteerStatusAction(id, newStatus);
    setUpdating(false);

    if (res.success && res.vol) {
      setVolunteers(
        volunteers.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
      );
      if (selectedVol && selectedVol.id === id) {
        setSelectedVol({ ...selectedVol, status: newStatus });
      }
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
            placeholder="Cari nama relawan, keahlian..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Volunteers Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Nama Relawan</th>
                <th className="p-4">Kontak & Domisili</th>
                <th className="p-4">Keahlian & Minat</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((vol) => (
                <tr key={vol.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900">{vol.name}</div>
                    <div className="text-[11px] text-slate-400">
                      Daftar: {new Date(vol.createdAt).toLocaleDateString('id-ID')}
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-mono text-slate-700">{vol.phone}</div>
                    <div className="text-[11px] text-slate-400">{vol.domicile}</div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="font-semibold text-teal-800 line-clamp-1">{vol.skills}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Minat: {vol.interests}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <select
                      value={vol.status}
                      onChange={(e) => handleStatusChange(vol.id, e.target.value)}
                      disabled={updating}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border focus:outline-hidden ${STATUS_BADGES[vol.status] || 'bg-slate-100'}`}
                    >
                      <option value="NEW">NEW (Baru)</option>
                      <option value="VERIFIED">VERIFIED (Diverifikasi)</option>
                      <option value="ACCEPTED">ACCEPTED (Diterima)</option>
                      <option value="ACTIVE">ACTIVE (Aktif)</option>
                      <option value="INACTIVE">INACTIVE (Tidak Aktif)</option>
                    </select>
                  </td>
                  <td className="p-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedVol(vol)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                    >
                      Lihat Motivasi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Relawan */}
      {selectedVol && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Profil Relawan Inklusi</h2>
                <span className="text-xs text-teal-700 font-bold">{selectedVol.name}</span>
              </div>
              <button onClick={() => setSelectedVol(null)} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-medium">Keahlian & Pengalaman:</span>
                <p className="font-bold text-slate-800 mt-0.5">{selectedVol.skills}</p>
                {selectedVol.experience && <p className="text-slate-600 mt-1">{selectedVol.experience}</p>}
              </div>

              <div>
                <span className="text-slate-400 font-medium">Ketersediaan:</span>
                <p className="font-bold text-slate-800 mt-0.5">{selectedVol.availability}</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900">Motivasi Bergabung:</span>
                <p className="text-slate-700 leading-relaxed">{selectedVol.motivation}</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedVol(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
