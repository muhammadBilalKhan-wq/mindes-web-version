
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bell, User, Hash, LogOut, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '/', icon: Home, label: 'Feed' },
    { href: '/search', icon: Search, label: 'Search' },
    { href: '/notifications', icon: Bell, label: 'Activity' },
    { href: '/profile/me', icon: User, label: 'Profile' },
  ];

  const NavLink = ({ item, isMobile = false }: { item: typeof navItems[0], isMobile?: boolean }) => (
    <Link href={item.href} title={item.label} onClick={() => setIsOpen(false)}>
      <div className={cn(
        "p-3 rounded-2xl transition-all duration-200 group relative flex items-center justify-center",
        pathname === item.href 
          ? "bg-primary text-primary-foreground shadow-lg scale-105" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted",
        isMobile && "w-full justify-start gap-3"
      )}>
        <item.icon className="w-6 h-6" />
        {isMobile && <span className="font-medium">{item.label}</span>}
        {/* Tooltip for desktop */}
        {!isMobile && (
          <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
            {item.label}
          </span>
        )}
      </div>
    </Link>
  );

  return (
    <>
      {/* Top Header for Logo - Fixed position as required */}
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

      {/* Floating Right Navigation Container */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50">
        {/* Desktop View: Vertical Stack */}
        <div className="hidden sm:flex flex-col items-center gap-3 p-2 bg-card/90 backdrop-blur-sm border rounded-3xl shadow-2xl">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>
          
          <div className="w-10 h-px bg-border my-1" />
          
          <Button 
            variant="ghost" 
            size="icon" 
            title="Log Out"
            className="rounded-2xl h-12 w-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors relative group"
          >
            <LogOut className="w-6 h-6" />
            <span className="absolute right-full mr-4 px-2 py-1 rounded-md bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
              Log Out
            </span>
          </Button>
        </div>

        {/* Mobile View: Collapsed Menu Button */}
        <div className="sm:hidden">
          <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
              <Button 
                size="icon" 
                className="h-14 w-14 rounded-full shadow-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="left" sideOffset={16} className="w-48 p-2 rounded-2xl bg-card/95 backdrop-blur-md shadow-2xl border-primary/10">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="focus:bg-transparent">
                    <NavLink item={item} isMobile />
                  </DropdownMenuItem>
                ))}
                <div className="h-px bg-border my-1" />
                <DropdownMenuItem asChild className="focus:bg-transparent">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="w-6 h-6" />
                    <span className="font-medium">Log Out</span>
                  </Button>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
}
