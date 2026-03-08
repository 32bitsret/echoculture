"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Our Program Areas' },
  { href: '#projects', label: 'Project Spotlights' },
  { href: '#team', label: 'Our Team & Volunteers' },
  { href: '/resources', label: 'Resources' },
  { href: '#get-involved', label: 'Get Involved' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-2xl font-bold font-headline text-primary">
          <Image src="/eco-culture-logo-black.png" alt="EcoCulture Hub Logo" width={200} height={50} className="dark:hidden" />
          <Image src="/eco-culture-logo-white.png" alt="EcoCulture Hub Logo" width={200} height={50} className="hidden dark:block" />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
          <Button asChild><Link href="#donate">Donate</Link></Button>
        </nav>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="p-4">
                <div className="flex justify-between items-center mb-8">
                  <Link href="/" className="text-xl font-bold font-headline text-primary" onClick={() => setIsOpen(false)}>
                    <Image src="/eco-culture-logo-black.png" alt="EcoCulture Hub Logo" width={180} height={45} className="dark:hidden" />
                    <Image src="/eco-culture-logo-white.png" alt="EcoCulture Hub Logo" width={180} height={45} className="hidden dark:block" />
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-lg font-medium hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  ))}
                  <Button asChild className="w-full mt-4"><Link href="#donate" onClick={() => setIsOpen(false)}>Donate</Link></Button>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
