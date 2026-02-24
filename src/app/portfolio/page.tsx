"use client";

import { useState, useEffect } from 'react';
import { db, Project, ProjectType } from '@/lib/db';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight } from 'lucide-react';

export default function PortfolioPage() {
  const [filter, setFilter] = useState<ProjectType | 'All'>('All');
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const allProjects = db.getProjects().filter(p => p.isVisible);
    setProjects(allProjects);
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.projectType === filter);

  const filterButtons: (ProjectType | 'All')[] = ['All', 'Website', 'App', 'Graphic'];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24 glass bg-white backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-white md:text-6xl font-bold heading-xl">Our Portfolio</h1>
            <p className="text-muted-foreground text-white  max-w-2xl mx-auto">
              A collection of our finest work across web, mobile, and brand design.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filterButtons.map((btn) => (
              <Button
                key={btn}
                variant="default"
                onClick={() => setFilter(btn)}
                className={
                  filter === btn
                    ? "opacity-100"
                    : "opacity-70 hover:opacity-100"
                }
              >
                {btn}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id}  className="group overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.images[0] || `https://picsum.photos/seed/${project.id}/800/600`}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-primary heading-md hover:bg-white">{project.projectType}</Badge>
                  </div>
                </div>
                <CardContent className="p-6 bg-transparent">
                  <h3 className="text-xl font-bold font-headline mb-2">{project.title}</h3>
                  <h1 className="font-white text-xl mb-4">{project.shortDescription}</h1>
                  <div className="flex items-center justify-between">
                    <Link href={`/portfolio/${project.id}`} className="text-primary font-bold text-sm flex items-center group-hover:gap-2 transition-all">
                      View Project <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No projects found in this category.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
