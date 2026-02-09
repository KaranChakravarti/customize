"use client";

import { useState, useEffect } from 'react';
import { db, Testimonial } from '@/lib/db';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Check, X, Trash2, Quote } from 'lucide-react';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setTestimonials(db.getTestimonials());
  }, []);

  const handleApprove = (id: string) => {
    db.updateTestimonial(id, { isApproved: true });
    setTestimonials(db.getTestimonials());
    toast({ title: "Testimonial Approved" });
  };

  const handleHide = (id: string) => {
    db.updateTestimonial(id, { isApproved: false });
    setTestimonials(db.getTestimonials());
    toast({ title: "Testimonial Hidden" });
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this testimonial?')) {
      db.deleteTestimonial(id);
      setTestimonials(db.getTestimonials());
      toast({ title: "Testimonial Deleted" });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-headline">Testimonial Moderation</h2>
      
      <Card className="border-none shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-12 text-muted-foreground">No testimonials yet.</TableCell>
                </TableRow>
              ) : (
                testimonials.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium whitespace-nowrap">
                      <div>{t.author}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </TableCell>
                    <TableCell className="max-w-md">
                      <p className="text-sm truncate">{t.content}</p>
                    </TableCell>
                    <TableCell>
                      <div className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                        t.isApproved ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      )}>
                        {t.isApproved ? 'Approved' : 'Pending'}
                      </div>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {t.isApproved ? (
                        <Button variant="outline" size="icon" onClick={() => handleHide(t.id)} title="Hide"><X className="h-4 w-4" /></Button>
                      ) : (
                        <Button variant="outline" size="icon" className="text-green-600" onClick={() => handleApprove(t.id)} title="Approve"><Check className="h-4 w-4" /></Button>
                      )}
                      <Button variant="outline" size="icon" className="text-destructive" onClick={() => handleDelete(t.id)} title="Delete"><Trash2 className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
