"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
          <Button asChild><Link href="#donate">Donate</Link></Button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-accent"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav dropdown */}
      {isOpen && (
        <div className="md:hidden bg-background border-t px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium py-2 hover:text-primary transition-colors border-b border-border/40 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="w-full mt-2">
            <Link href="#donate" onClick={() => setIsOpen(false)}>Donate</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
