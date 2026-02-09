"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { db, Project } from '@/lib/db';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, ChevronLeft, Globe, Terminal, Box } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProjectDetailPage() {
  const params = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const p = db.getProjects().find(item => item.id === params.id);
    if (p) setProject(p);
  }, [params.id]);

  if (!project) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-20 bg-white">
        <div className="container mx-auto px-4">
          <Link href="/portfolio" className="flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Portfolio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-secondary text-primary hover:bg-secondary/80 px-4 py-1">{project.projectType}</Badge>
                <h1 className="text-4xl md:text-5xl font-bold font-headline">{project.title}</h1>
              </div>

              <div className="prose max-w-none text-muted-foreground text-lg leading-relaxed">
                <p>{project.shortDescription}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div className="flex items-start gap-3 p-4 bg-background rounded-xl">
                  <Terminal className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Tech Stack</h4>
                    <p className="text-sm text-muted-foreground">{project.techStack}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background rounded-xl">
                  <Box className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Service Category</h4>
                    <p className="text-sm text-muted-foreground">{project.serviceCategory}</p>
                  </div>
                </div>
              </div>

              {project.liveUrl && (
                <Button asChild size="lg" className="bg-primary w-full md:w-auto h-14 px-8">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Visit Live Project <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>

            <div className="space-y-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={project.images[0] || `https://picsum.photos/seed/${project.id}/1200/900`}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {project.images.slice(1).map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden shadow-md">
                    <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover" />
                  </div>
                ))}
                {/* Fill remaining with placeholders if no extra images provided by admin */}
                {project.images.length < 2 && [1,2,3].map(i => (
                   <div key={i} className="relative aspect-square rounded-xl overflow-hidden opacity-50">
                    <Image src={`https://picsum.photos/seed/${project.id}-${i}/400/400`} alt="placeholder" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
