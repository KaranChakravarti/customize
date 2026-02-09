import Link from 'next/link';
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold font-headline">C&C</span>
            </div>
            <span className="text-xl font-bold font-headline tracking-tight">Create & Customize</span>
          </Link>
          <p className="text-white/80 text-sm">
            Premium agency delivering world-class digital solutions in Website Development, Apps, and Creative Design.
          </p>
          <div className="flex gap-4">
            <Facebook className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            <Twitter className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            <a href="https://www.instagram.com/create2customize/" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" /></a>
            <Linkedin className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href="/services" className="hover:text-accent">Our Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-accent">Portfolio</Link></li>
            <li><Link href="/team" className="hover:text-accent">The Team</Link></li>
            <li><Link href="/testimonials" className="hover:text-accent">Client Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Web Development</li>
            <li>App Development</li>
            <li>Graphic Design</li>
            <li>SEO Optimization</li>
            <li>Maintenance & AMC</li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-white/80">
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
