"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Briefcase, Users, MessageSquare, ListCheck, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const adminNav = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/admin/projects', icon: Briefcase },
  { name: 'Services', href: '/admin/services', icon: ListCheck },
  { name: 'Team', href: '/admin/team', icon: Users },
  { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  { name: 'Leads', href: '/admin/leads', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render layout elements for the login page
  if (pathname === '/admin/login') return <>{children}</>;

  const handleLogout = () => {
    document.cookie = "cnc_admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.replace('/admin/login');
  };

  // Prevent hydration errors by waiting for mount
  if (!isMounted) return <div className="min-h-screen bg-slate-50" />;

  const activeNavItem = adminNav.find(item => item.href === pathname);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-slate-50 w-full font-body">
        <Sidebar className="border-r border-border bg-white">
          <SidebarHeader className="p-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                <span className="text-white font-bold font-headline">C&C</span>
              </div>
              <span className="font-bold font-headline text-primary tracking-tight">Admin Console</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="px-3">
            <SidebarMenu>
              {adminNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                      pathname === item.href 
                        ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90" 
                        : "text-muted-foreground hover:bg-secondary hover:text-primary"
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <div className="mt-8 pt-8 border-t border-border">
                <SidebarMenuItem>
                  <SidebarMenuButton 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors w-full"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Logout</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </div>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        
        <SidebarInset className="flex-1 overflow-auto">
          <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-border sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-slate-100" />
              <div className="h-4 w-px bg-border mx-2" />
              <h1 className="text-lg font-bold font-headline text-slate-800">
                {activeNavItem?.name || 'Admin'}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden sm:block">
                Logged in as <span className="font-bold text-primary">admin</span>
              </div>
            </div>
          </header>
          <main className="p-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
