"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    // Check for cookie on client side as a secondary check
    const isAuthenticated = document.cookie.includes('cnc_admin_auth=authenticated');
    if (isAuthenticated) {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/admin/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-12 h-12 bg-primary rounded-xl" />
        <p className="text-muted-foreground font-headline font-bold">Redirecting...</p>
      </div>
    </div>
  );
}
