"use client";

import CustomizeFeatureSection from '@/components/features/CustomizeFeatureSection';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Rocket, Code, Palette, Search, Settings, ArrowRight, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { db, Project } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const features = [
  { icon: Code, title: "Web Development", desc: "Custom-built, fast, and scalable websites." },
  { icon: Rocket, title: "App Development", desc: "Intuitive mobile experiences for iOS & Android." },
  { icon: Palette, title: "Graphic Design", desc: "Stunning visuals that define your brand." },
  { icon: Search, title: "SEO", desc: "Drive organic traffic and rank on page one." },
  { icon: Settings, title: "Maintenance", desc: "Reliable support and AMC services." },
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    // Get visible projects and show the latest 3
    const allProjects = db.getProjects().filter(p => p.isVisible).slice(0, 3);
    setProjects(allProjects);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center overflow-hidden bg-primary">
          
          {/* <div className="absolute inset-0 z-0">
            
             <Image 
              src="https://images.unsplash.com/photo-1571101628768-6bae026844b6" 
              alt="Creative Agency" 
              fill 
              className="object-cover opacity-20"
              priority
              data-ai-hint="creative agency"
             />
          </div> */}
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-bold font-headline text-white mb-6 leading-tight">
                Transforming Your Ideas into <span className="text-accent">Digital Reality.</span>
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-xl">
                Premium web and mobile experiences crafted with precision. Creative, functional, and built for your business growth.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-accent text-primary hover:bg-accent/90" asChild>
                  <Link href="/portfolio">View Our Work</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </div>
            
          </div>
          <div className="container  px-4 relative z-10">
          <Image
                        src="/cc.gif" // Assuming bg.gif is in your public folder
                        alt="Animated Background Illustration"
                        width={500} // A more appropriate default width for an illustration
                        height={300} // Maintain aspect ratio or adjust as needed
                        layout="responsive" // Makes the image responsive within its container
                        objectFit="contain" // Ensures the entire image is visible
                        unoptimized={true} // Good for GIFs to preserve animation
                        className="mx-auto rounded-md" // Centers the image and adds slight rounding
                      />
                      </div>
        </section>

              {/* The Scrollytelling Section */}
              <CustomizeFeatureSection />

        {/* Services Overview */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-4">What We Do</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital services tailored for international standards and local needs.
            </p>
          </div>
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group border border-border">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold font-headline mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Portfolio Section - Prominent & Must Watch */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold font-headline mb-4 text-primary">Our Featured Work</h2>
                <p className="text-muted-foreground text-lg">
                  Explore some of our latest projects across web, app development, and brand design.
                </p>
              </div>
              <Button asChild variant="outline" className="group">
                <Link href="/portfolio">
                  View Full Portfolio <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>

            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <Card key={project.id} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={project.images[0] || `https://picsum.photos/seed/${project.id}/800/600`}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 text-primary hover:bg-white">{project.projectType}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6 bg-white">
                      <h3 className="text-xl font-bold font-headline mb-2">{project.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.shortDescription}</p>
                      <div className="flex items-center justify-between">
                        <Link href={`/portfolio/${project.id}`} className="text-primary font-bold text-sm flex items-center hover:gap-2 transition-all">
                          Case Study <ArrowRight className="h-4 w-4 ml-1" />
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
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <p className="text-muted-foreground">Portfolio is being updated. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 bg-primary relative overflow-hidden">
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold font-headline text-white mb-6">Ready to start your project?</h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg">
              Contact us today for a free consultation and quote. Let's build something amazing together.
            </p>
            <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 px-12 h-14" asChild>
              <Link href="/contact">Contact Us Now</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
