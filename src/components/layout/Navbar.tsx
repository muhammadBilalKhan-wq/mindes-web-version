
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, PlusSquare, Bell, User, Hash } from 'lucide-react';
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 backdrop-blur-md md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 h-16">
        <Link href="/" className="hidden md:flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Hash className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="font-headline font-bold text-lg hidden lg:inline">Nexus</span>
        </Link>

        <div className="flex w-full justify-around md:w-auto md:gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "p-2 rounded-xl transition-colors",
                pathname === item.href ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}>
                <item.icon className="w-6 h-6 md:w-7 md:h-7" />
                <span className="sr-only">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
           <Button variant="outline" size="sm" className="rounded-full">
            Log Out
           </Button>
        </div>
      </div>
    </nav>
  );
}
