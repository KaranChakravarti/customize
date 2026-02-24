"use client";

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { db, Service } from '@/lib/db';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Code, Rocket, Palette, Search, Settings, CheckCircle2 } from 'lucide-react';

const icons = [Code, Rocket, Palette, Search, Settings];

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    setServices(db.getServices());
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow glass bg-white backdrop-blur-sm py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <h1 className="text-white md:text-6xl font-bold heading-xl">What We Offer</h1>
            <p className="text-white max-w-2xl mx-auto">
              Tailored digital solutions designed to help your business scale and succeed in a competitive landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <Card key={service.id} className="border-none shadow-xl hover:shadow-2xl transition-all group rounded-3xl overflow-hidden">
                  <div className="flex flex-col glass md:flex-row h-full">
                    <div className="bg-primary p-8 md:w-1/3 flex items-center justify-center group-hover:bg-primary/90 transition-colors">
                      <Icon className="h-16 w-16 text-accent" />
                    </div>
                    <div className="p-8 md:w-2/3 bg-white">
                      <h3 className="text-2xl font-bold font-headline mb-4 text-primary">{service.title}</h3>
                      <div className="space-y-3 mb-8">
                        {service.categories.map(cat => (
                          <div key={cat.id} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="h-4 w-4 text-accent fill-accent/10" />
                            <span>{cat.name}</span>
                          </div>
                        ))}
                      </div>
                      <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
                        <Link href="/contact">Inquire Now</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-32 text-center bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6">Need a Custom Solution?</h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
                Sometimes business needs fall outside standard categories. We love technical challenges and bespoke creative projects.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 h-14 px-10 rounded-full text-lg" asChild>
                <Link href="/contact">Let's Discuss Your Vision</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
