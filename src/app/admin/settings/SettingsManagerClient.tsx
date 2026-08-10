'use client';

import React, { useState } from 'react';
import { updateOrganizationSettingAction } from '@/app/actions/admin-crud';
import { Save, CheckCircle2 } from 'lucide-react';

interface SettingItem {
  id: string;
  key: string;
  value: string;
  description?: string | null;
}

export function SettingsManagerClient({ initialSettings }: { initialSettings: SettingItem[] }) {
  const [settings, setSettings] = useState<SettingItem[]>(initialSettings);
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const handleValueChange = (key: string, newValue: string) => {
    setSettings(settings.map((s) => (s.key === key ? { ...s, value: newValue } : s)));
  };

  const handleSave = async (key: string, value: string) => {
    setSavingKey(key);
    setSavedKey(null);

    await updateOrganizationSettingAction(key, value);

    setSavingKey(null);
    setSavedKey(key);
    setTimeout(() => setSavedKey(null), 2500);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 space-y-6">
      <div className="space-y-4">
        {settings.map((setting) => (
          <div
            key={setting.key}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-0.5 sm:w-1/3">
              <span className="font-mono text-xs font-bold text-teal-800">{setting.key}</span>
              <p className="text-[11px] text-slate-500">{setting.description || 'Pengaturan sistem'}</p>
            </div>

            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={setting.value}
                onChange={(e) => handleValueChange(setting.key, e.target.value)}
                className="flex-1 px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="button"
                onClick={() => handleSave(setting.key, setting.value)}
                disabled={savingKey === setting.key}
                className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1 shrink-0 disabled:opacity-50"
              >
                {savingKey === setting.key ? (
                  <span>Menyimpan...</span>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan</span>
                  </>
                )}
              </button>
            </div>

            {savedKey === setting.key && (
              <span className="text-xs text-emerald-600 font-bold flex items-center shrink-0">
                <CheckCircle2 className="w-4 h-4 mr-1" /> Tersimpan
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
