"use client";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import ServicesMegaMenu from '@/components/ServicesMegaMenu';

const navItems = [
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Team', href: '/team' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
 
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isBrandHover, setIsBrandHover] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="flex items-center"
          onMouseEnter={() => setIsBrandHover(true)}
          onMouseLeave={() => setIsBrandHover(false)}
        >
          <Link href="/" className="flex items-center">
            <Image
              src="/cc.gif"
              alt="BG Wealth Club Logo"
              width={50}
              height={50}
              priority
              style={{ borderRadius: '5px' }}
            />
            <h1 className="text-xl font-bold gap-8 m-3 text-white">CREATE & CUSTOMIZE</h1>
          </Link>
        </div>
        

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            item.name === 'Services' ? (
              <div key={item.href} className="services-menu-trigger left-1/2 -translate-x-1/2">
                <ServicesMegaMenu isOpen={isBrandHover} />
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-lg font-bold transition-colors hover:text-blue-500 ",
                  pathname === item.href ? "text-blue-500 font-semibold" : "text-white"
                )}
              >
                {item.name}
              </Link>
            )
          ))}
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-border py-4 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block py-2 text-base font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Button asChild className="w-full mt-4 bg-primary">
            <Link href="/contact" onClick={() => setIsOpen(false)}>Get Started</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
