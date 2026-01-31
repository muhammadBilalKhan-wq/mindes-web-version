
"use client";

import React from 'react';
import Link from 'next/link';

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b bg-background/80 backdrop-blur-md h-16 md:h-10 flex items-center px-6 transition-all duration-300">
      <div className="w-full flex justify-start md:justify-center items-center">
        <Link
          href="/"
          id="nexus"
          className="flex items-center gap-2 group transition-all duration-300"
          title="Mindes Home"
        >
          <span className="font-headline font-bold text-xl block md:hidden">
            Mindes
          </span>
          <span className="font-headline font-bold text-base hidden md:block leading-none">
            M
          </span>
        </Link>
      </div>
    </header>
  );
}
