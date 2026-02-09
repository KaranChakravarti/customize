"use client";

import { useEffect, useState } from 'react';
import { db, TeamMember } from '@/lib/db';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Github, Twitter } from 'lucide-react';
import Image from 'next/image';

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    setMembers(db.getTeam().filter(m => m.isVisible));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary">Meet the Experts</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our diverse team of designers, developers, and strategists are dedicated to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {members.map((member) => (
              <div key={member.id} className="group">
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-6 shadow-xl grayscale hover:grayscale-0 transition-all duration-500">
                  <Image
                    src={member.photoUrl || `https://picsum.photos/seed/${member.id}/400/400`}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-headline text-primary">{member.name}</h3>
                  <p className="text-accent-foreground/60 text-sm font-bold uppercase tracking-widest">{member.role}</p>
                  {member.bio && <p className="text-sm text-muted-foreground line-clamp-2">{member.bio}</p>}
                  <div className="flex gap-4 pt-2">
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className="text-slate-400 hover:text-primary"><Linkedin className="h-5 w-5" /></a>
                    )}
                    {member.socials.github && (
                      <a href={member.socials.github} className="text-slate-400 hover:text-primary"><Github className="h-5 w-5" /></a>
                    )}
                    {member.socials.twitter && (
                      <a href={member.socials.twitter} className="text-slate-400 hover:text-primary"><Twitter className="h-5 w-5" /></a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {members.length === 0 && (
              [1,2,3,4].map(i => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-square bg-slate-100 rounded-3xl" />
                  <div className="h-4 w-3/4 bg-slate-100 rounded" />
                  <div className="h-3 w-1/2 bg-slate-100 rounded" />
                </div>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
