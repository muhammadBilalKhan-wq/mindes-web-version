
"use client";

import { Navbar } from './Navbar';

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0 md:pt-16">
      <Navbar />
      <main className="mx-auto max-w-2xl bg-card min-h-[calc(100vh-64px)] shadow-sm md:border-x">
        {children}
      </main>
    </div>
  );
}
