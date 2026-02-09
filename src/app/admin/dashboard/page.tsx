"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";
import { Briefcase, Users, MessageSquare, Settings, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    team: 0,
    testimonials: 0,
    leads: 0
  });

  useEffect(() => {
    setStats({
      projects: db.getProjects().length,
      team: db.getTeam().length,
      testimonials: db.getTestimonials().length,
      leads: db.getLeads().length
    });
  }, []);

  const metricCards = [
    { title: 'Total Projects', value: stats.projects, icon: Briefcase, color: 'bg-blue-500' },
    { title: 'Team Members', value: stats.team, icon: Users, color: 'bg-green-500' },
    { title: 'Testimonials', value: stats.testimonials, icon: MessageSquare, color: 'bg-purple-500' },
    { title: 'New Leads', value: stats.leads, icon: Settings, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric, idx) => (
          <Card key={idx} className="border-none shadow-sm overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <div className={cn("p-2 rounded-lg text-white", metric.color)}>
                <metric.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-headline">{metric.value}</div>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-600 font-medium">
                <TrendingUp className="h-3 w-3" />
                <span>Updated just now</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle className="font-headline">Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.leads === 0 ? (
              <p className="text-muted-foreground text-sm italic">No leads captured yet.</p>
            ) : (
              <div className="space-y-4">
                {db.getLeads().slice(0, 5).map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <div className="font-bold text-sm">{lead.name}</div>
                      <div className="text-xs text-muted-foreground">{lead.email}</div>
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase",
                      lead.status === 'New' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                    )}>
                      {lead.status}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle className="font-headline">Admin Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Welcome to the Create & Customize administration panel. From here you can manage all dynamic aspects of your agency's website.
            </p>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
              <h4 className="font-bold text-primary text-sm mb-1">AI Tooling Ready</h4>
              <p className="text-xs text-primary/70">
                Utilize our built-in AI assistant when adding new projects to generate professional, SEO-friendly descriptions automatically.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
