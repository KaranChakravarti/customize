import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Image from "next/image";

export const metadata: Metadata = {
  title: {
    default: "Create & Customize | Premium Agency",
    template: "%s | Create & Customize",
  },
  description:
    "Digital agency offering website development, mobile apps, graphic design, SEO, and maintenance services for small businesses and startups.",
  metadataBase: new URL("https://www.customiz.in"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  openGraph: {
    title: "Create & Customize | Premium Agency",
    description:
      "Digital agency offering website development, mobile apps, graphic design, SEO, and maintenance services for small businesses and startups.",
    url: "https://www.customiz.in",
    siteName: "Create & Customize",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.customiz.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Create & Customize digital agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Create & Customize | Premium Agency",
    description:
      "Digital agency offering website development, mobile apps, graphic design, SEO, and maintenance services.",
    creator: "@creat2customize",
    images: ["https://www.customiz.in/twitter-card.png"],
  },
  icons: {
    icon: "/c.ico",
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <script
          key="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Create & Customize",
              url: "https://www.customiz.in",
              logo: "https://www.customiz.in/c.ico",
              sameAs: [
                "https://www.instagram.com/creat2customize",
                "https://www.twitter.com/yourprofile",
                "https://www.linkedin.com/company/yourprofile",
              ],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91 8416926214",
                  contactType: "customer service",
                  areaServed: "India",
                  availableLanguage: ["English"],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-body antialiased relative min-h-screen">
        {/* Fixed Background for every page */}
        <div className="fixed inset-0 w-full h-full -z-10 ">
          <Image
            src="/code2.jpg"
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
