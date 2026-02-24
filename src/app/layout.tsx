import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Create & Customize | Premium Agency',
  description: 'Expert Website & App Development, Graphic Design, SEO, and Maintenance services.',
  icons: {
    icon: '/c.ico', // Change this line
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased relative min-h-screen">
         {/* Fixed Background for every page */}
         <div className="fixed inset-0 w-full h-full -z-10 bg-black">
          <Image
            src="/bg5.gif"
            alt="Animated Background"
            fill
            className="object-cover opacity-90"
            unoptimized={true}
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {children}
        <Toaster />
      </body>
    </html>
  );
}
