
"use client"

import Link from 'next/link';
import { Plane, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Plane className="h-6 w-6 text-primary rotate-45" />
          <span className="font-headline text-xl font-bold tracking-tight text-primary">SkyReserve</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          <Link href="/search" className="transition-colors hover:text-primary">Search Flights</Link>
          <Link href="/bookings" className="transition-colors hover:text-primary">My Bookings</Link>
          <Link href="/profile" className="transition-colors hover:text-primary">Profile</Link>
          <Link href="/admin" className="transition-colors hover:text-primary text-muted-foreground">Admin</Link>
          <Button variant="default" size="sm" className="rounded-full px-6">Login</Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <div className={cn(
        "md:hidden absolute top-16 left-0 right-0 bg-background border-b p-4 transition-all duration-300 ease-in-out",
        isOpen ? "block opacity-100" : "hidden opacity-0"
      )}>
        <nav className="flex flex-col space-y-4">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/search" onClick={() => setIsOpen(false)}>Search Flights</Link>
          <Link href="/bookings" onClick={() => setIsOpen(false)}>My Bookings</Link>
          <Link href="/profile" onClick={() => setIsOpen(false)}>Profile</Link>
          <Link href="/admin" onClick={() => setIsOpen(false)}>Admin</Link>
          <Button variant="default" className="w-full">Login</Button>
        </nav>
      </div>
    </header>
  );
}
