"use client";

import { useState, useEffect } from 'react';
import { db, Lead, LeadStatus } from '@/lib/db';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Mail, Clock, Trash2, ExternalLink } from 'lucide-react';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setLeads(db.getLeads());
  }, []);

  const handleStatusChange = (id: string, status: LeadStatus) => {
    db.updateLeadStatus(id, status);
    setLeads(db.getLeads());
    toast({ title: `Lead marked as ${status}` });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-headline">Contact Leads</h2>
      
      <Card className="border-none shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-12 text-muted-foreground">No leads found.</TableCell>
                </TableRow>
              ) : (
                leads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="font-bold">{lead.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {lead.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm max-w-md italic text-slate-600 line-clamp-2">{lead.message}</p>
                    </TableCell>
                    <TableCell>
                      <Select 
                        value={lead.status} 
                        onValueChange={(v: LeadStatus) => handleStatusChange(lead.id, v)}
                      >
                        <SelectTrigger className={cn(
                          "w-32 h-8 text-xs font-bold",
                          lead.status === 'New' ? "border-orange-200 bg-orange-50 text-orange-700" :
                          lead.status === 'Contacted' ? "border-blue-200 bg-blue-50 text-blue-700" :
                          "border-green-200 bg-green-50 text-green-700"
                        )}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="New">New</SelectItem>
                          <SelectItem value="Contacted">Contacted</SelectItem>
                          <SelectItem value="Closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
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
