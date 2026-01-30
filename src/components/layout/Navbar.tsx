
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bell, User, Hash, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: Home, label: 'Feed' },
    { href: '/search', icon: Search, label: 'Search' },
    { href: '/notifications', icon: Bell, label: 'Activity' },
    { href: '/profile/me', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Top Header - Kept for branding */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b bg-background/80 backdrop-blur-md h-16">
        <div className="mx-auto flex max-w-2xl items-center px-4 h-full">
          <Link href="/" id="nexus" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
              <Hash className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-headline font-bold text-lg">Nexus</span>
          </Link>
        </div>
      </header>

      {/* Floating Responsive Navigation Container */}
      <nav className={cn(
        "fixed z-50 flex items-center bg-card/90 backdrop-blur-lg border shadow-2xl p-2 transition-all duration-300",
        // Mobile: Bottom centered, horizontal
        "bottom-6 left-1/2 -translate-x-1/2 flex-row gap-4 rounded-full",
        // Desktop/Tablet: Right centered, vertical
        "sm:top-1/2 sm:right-6 sm:left-auto sm:bottom-auto sm:-translate-y-1/2 sm:translate-x-0 sm:flex-col sm:gap-3 sm:rounded-[2rem]"
      )}>
        <div className="flex flex-row sm:flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                title={item.label}
                className={cn(
                  "p-3 rounded-full sm:rounded-2xl transition-all duration-200 group relative flex items-center justify-center",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg scale-105" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className="w-6 h-6" />
                {/* Tooltip for desktop only */}
                <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden sm:block">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
        
        <div className="w-px h-8 bg-border mx-1 sm:w-10 sm:h-px sm:my-1" />
        
        <Button 
          variant="ghost" 
          size="icon" 
          title="Log Out"
          className="rounded-full sm:rounded-2xl h-12 w-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors relative group"
        >
          <LogOut className="w-6 h-6" />
          <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden sm:block">
            Log Out
          </span>
        </Button>
      </nav>
    </>
  );
}
