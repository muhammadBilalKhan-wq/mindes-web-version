
"use client";

import { Navbar } from './Navbar';
import { RightSidebar } from '@/../frontend/components/RightSidebar';

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background pt-16 md:pt-10 pb-24 sm:pb-0">
      <Navbar />
      <RightSidebar />
      <main className="mx-auto max-w-2xl min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-40px)]">
        {children}
      </main>
    </div>
  );
}
