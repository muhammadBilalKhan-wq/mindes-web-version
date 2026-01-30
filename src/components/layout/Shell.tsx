"use client";

import { Navbar } from './Navbar';

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background pt-16 md:pt-10 pb-24 sm:pb-0">
      <Navbar />
      <main className="mx-auto max-w-2xl bg-card min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-40px)] shadow-sm md:border-x">
        {children}
      </main>
    </div>
  );
}
