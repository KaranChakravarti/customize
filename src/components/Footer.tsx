import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { Youtube, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black/60 backdrop-blur-md text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center">
          <Image
            src="/cc.gif"
            alt="BG Wealth Club Logo"
            width={50}
            height={50}
            priority
            style={{ borderRadius: '5px' }}
          />
          <h1 className="text-xl font-bold gap-8 p-2 text-white">CREATE & CUSTOMIZE</h1>
        </Link>
          <p className="text-white/80 text-sm">
            Premium agency delivering world-class digital solutions in Website Development, Apps, and Creative Design.
          </p>
          <div className="flex gap-4">
            <Youtube className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            <Twitter className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            <a href="https://www.instagram.com/create2customize/" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" /></a>
            <Linkedin className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-xl text-white/80">
            <li><Link href="/services" className="hover:text-accent">Our Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-accent">Portfolio</Link></li>
            <li><Link href="/team" className="hover:text-accent">The Team</Link></li>
            <li><Link href="/testimonials" className="hover:text-accent">Client Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-xl text-white/80">
            <li>Web Development</li>
            <li>App Development</li>
            <li>Graphic Design</li>
            <li>SEO Optimization</li>
            <li>Maintenance & AMC</li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-2xl font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-xl text-white/80">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+91 84169 26214</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:create2customize@gmail.com" className="hover:text-accent">create2customize@gmail.com</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Hyderabad-500020, India.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Create & Customize. All rights reserved.
      </div>
    </footer>
  );
}
