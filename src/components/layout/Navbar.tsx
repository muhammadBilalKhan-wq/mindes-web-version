"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bell, User, MoreHorizontal, Newspaper, BookOpen, MessageSquareQuote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from '@/hooks/use-mobile';

export function Navbar() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const navItems = [
    { href: '/', icon: Home, label: 'Feed' },
    { href: '/search', icon: Search, label: 'Search' },
    { href: '/notifications', icon: Bell, label: 'Activity' },
    { href: '/profile/me', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Top Header - Responsive positioning for the Brand */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b bg-background/80 backdrop-blur-md h-16 md:h-10 flex items-center px-6 transition-all duration-300">
        <div className="w-full flex justify-start md:justify-center items-center">
          <Link
            href="/"
            id="nexus" // Requirement 1: Keep id="nexus"
            className="flex items-center gap-2 group transition-all duration-300"
            title="Mindes Home"
          >
            {/* Mobile: Full text, normal size */}
            <span className="font-headline font-bold text-xl block md:hidden">
              Mindes
            </span>
            {/* Desktop/Tablet: Just M, slightly smaller */}
            <span className="font-headline font-bold text-base hidden md:block leading-none">
              M
            </span>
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
                title={item.label} // Accessibility requirement
                className={cn(
                  "p-3 md:p-2.5 rounded-full md:rounded-2xl transition-all duration-200 group relative flex items-center justify-center",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className="w-6 h-6 md:w-5 md:h-5" />
                <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="w-px h-8 bg-border mx-1 md:w-10 md:h-px md:my-1" />

        {/* Requirement 2: More/Options icon */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              title="More" // Accessibility requirement
              className="rounded-full md:rounded-2xl h-12 w-12 md:h-10 md:w-10 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors relative group outline-none focus-visible:ring-0"
              aria-label="More options"
            >
              <MoreHorizontal className="w-7 h-7 md:w-6 md:h-6" />
              <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
                More
              </span>
            </Button>
          </DropdownMenuTrigger>
          {/* Requirement 3: Popup menu */}
          <DropdownMenuContent
            side={isMobile ? "top" : "left"}
            align={isMobile ? "center" : "end"}
            sideOffset={isMobile ? 20 : 16}
            className="w-56 md:w-80 p-2 rounded-2xl shadow-2xl border bg-card/95 backdrop-blur-xl animate-in fade-in zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 duration-200"
            role="menu" // Accessibility requirement
          >
            <DropdownMenuItem className="flex items-center gap-3 p-3 rounded-xl cursor-pointer focus:bg-primary focus:text-primary-foreground transition-colors group" title="Articles">
              <Newspaper className="w-5 h-5 opacity-70 group-focus:opacity-100" />
              <span className="font-medium">Articles</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-3 p-3 rounded-xl cursor-pointer focus:bg-primary focus:text-primary-foreground transition-colors group" title="Research Papers">
              <BookOpen className="w-5 h-5 opacity-70 group-focus:opacity-100" />
              <span className="font-medium">Research Papers</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-3 p-3 rounded-xl cursor-pointer focus:bg-primary focus:text-primary-foreground transition-colors group" title="Debate Room">
              <MessageSquareQuote className="w-5 h-5 opacity-70 group-focus:opacity-100" />
              <span className="font-medium">Debate Room</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </>
  );
}
