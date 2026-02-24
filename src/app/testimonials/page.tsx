"use client";

import { useState, useEffect } from 'react';
import { db, Testimonial } from '@/lib/db';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Quote } from 'lucide-react';
import GlassCard from '@/components/GlassCard';

export default function TestimonialsPage() {
  const [list, setList] = useState<Testimonial[]>([]);
  const { toast } = useToast();
  const [formData, setFormData] = useState({ author: '', role: '', content: '' });

  useEffect(() => {
    setList(db.getTestimonials().filter(t => t.isApproved));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    db.addTestimonial(formData);
    toast({ title: "Submitted!", description: "Your testimonial is pending approval." });
    setFormData({ author: '', role: '', content: '' });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24 glass bg-white backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-yellow-400 ">Client Success Stories</h1>
            <p className="text-white max-w-2xl mx-auto">
              Don't just take our word for it. Hear what our international clients have to say about working with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {list.map((t) => (
              <Card key={t.id} className="relative bg-white border-none shadow-xl rounded-3xl overflow-hidden pt-12">
                <div className="absolute top-4 left-6 text-primary/10">
                  <Quote className="h-16 w-16 rotate-12" />
                </div>
                <CardContent className="relative z-10 px-8 pb-10">
                  <p className="text-slate-700 italic mb-8 leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold">{t.author}</h4>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {list.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white/50 rounded-3xl border border-dashed border-border">
                <p className="text-white">Be the first to share your experience!</p>
              </div>
            )}
          </div>

          <div className="max-w-2xl mx-auto">
            <GlassCard className="border-none shadow-2xl bg-primary text-white p-2">
              <CardContent className="p-8 space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl font-bold font-headline mb-2">Share Your Experience</h2>
                  <p className="text-white/60 text-sm">We value your feedback and appreciate your partnership.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input 
                      required 
                      placeholder="Your Name" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-12"
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                    />
                    <Input 
                      required 
                      placeholder="Company / Role" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-12"
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                    />
                  </div>
                  <Textarea 
                    required 
                    placeholder="Tell us about our work together..." 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-32"
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                  />
                  <Button type="submit" className="w-full bg-accent text-primary hover:bg-accent/90 font-bold h-12">
                    Submit Testimonial
                  </Button>
                </form>
              </CardContent>
            </GlassCard>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
