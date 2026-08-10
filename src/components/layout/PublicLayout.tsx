'use client';

import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Header />
      <main id="main-content" className="flex-1 focus:outline-hidden" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
