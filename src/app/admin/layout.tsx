import React from 'react';
import { getCurrentUser } from '@/lib/auth';
import { handleLogoutAction } from '@/app/actions/admin-auth';
import { AdminSidebar } from './AdminSidebar';
import { LogOut, ShieldCheck } from 'lucide-react';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  // If user is not logged in, allow login page or redirect
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <AdminSidebar user={user} />

      <div className="flex-1 lg:pl-64 min-h-screen flex flex-col overflow-x-hidden">
        {/* Top Header Bar with Profile & Account Details in Top Right Corner */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-2xs">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-black text-[#0F766E] bg-[#0F766E]/10 px-2.5 py-1 rounded-md uppercase tracking-wider">
              OCI Admin Hub
            </span>
          </div>

          {/* User Profile Info in Top Right Corner */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-2xl">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={user.name}
                className="w-8 h-8 rounded-xl object-cover border border-[#0F766E] shrink-0"
              />
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-slate-900 leading-tight">{user.name}</div>
                <div className="text-[10px] font-extrabold text-[#0F766E] flex items-center space-x-0.5">
                  <ShieldCheck className="w-3 h-3 inline mr-0.5 text-[#0F766E]" />
                  <span>Administrator OCI</span>
                </div>
              </div>
            </div>

            <form action={handleLogoutAction}>
              <button
                type="submit"
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer border border-transparent hover:border-red-200 flex items-center space-x-1"
                title="Keluar (Logout)"
              >
                <LogOut className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold text-red-600 hidden sm:inline">Keluar</span>
              </button>
            </form>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
