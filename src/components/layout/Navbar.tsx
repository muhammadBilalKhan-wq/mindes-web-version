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
      {/* Top Header - Ultra compact on desktop, normal on mobile */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b bg-background/80 backdrop-blur-md h-16 md:h-10 flex items-center px-6 transition-all duration-300">
        <div className="w-full flex justify-start md:justify-center">
          <Link 
            href="/" 
            id="nexus" 
            className="flex items-center gap-2 group transition-all duration-300"
            title="Mindes Home"
          >
            <div className="w-8 h-8 md:w-5 md:h-5 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
              <Hash className="text-primary-foreground w-5 h-5 md:w-3.5 md:h-3.5" />
            </div>
            <span className="font-headline font-bold text-xl md:text-sm">Mindes</span>
          </Link>
        </div>
      </header>

      {/* Responsive Floating Navigation Container */}
      <nav className={cn(
        "fixed z-50 flex items-center bg-card/90 backdrop-blur-lg border shadow-2xl p-2 transition-all duration-300",
        // Mobile (sm): Bottom-center horizontal bar
        "bottom-6 left-1/2 -translate-x-1/2 flex-row gap-4 rounded-full",
        // Desktop/Tablet (md and lg): Right-center vertical column
        "md:top-1/2 md:right-6 md:left-auto md:bottom-auto md:-translate-y-1/2 md:translate-x-0 md:flex-col md:gap-3 md:rounded-[2rem]"
      )}>
        <div className="flex flex-row md:flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                title={item.label}
                className={cn(
                  "p-3 md:p-2.5 rounded-full md:rounded-2xl transition-all duration-200 group relative flex items-center justify-center",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg scale-105" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className="w-6 h-6 md:w-5 md:h-5" />
                {/* Tooltip for desktop only */}
                <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
        
        {/* Responsive Separator */}
        <div className="w-px h-8 bg-border mx-1 md:w-10 md:h-px md:my-1" />
        
        <Button 
          variant="ghost" 
          size="icon" 
          title="Log Out"
          className="rounded-full md:rounded-2xl h-12 w-12 md:h-10 md:w-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors relative group"
        >
          <LogOut className="w-6 h-6 md:w-5 md:h-5" />
          <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
            Log Out
          </span>
        </Button>
      </nav>
    </>
  );
}
