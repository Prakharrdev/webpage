import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// @ts-ignore
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIGBED ACM - Special Interest Group on Embedded Systems",
  description: "ACM Special Interest Group on Embedded Systems at Manipal University Jaipur. Pioneering Innovation in Embedded Computing.",
  
  // Open Graph (WhatsApp, Facebook, LinkedIn)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sigbed-acm-muj.vercel.app',
    siteName: 'SIGBED ACM MUJ',
    title: 'SIGBED ACM - Embedded Systems Innovation',
    description: 'Join the ACM Special Interest Group on Embedded Systems at Manipal University Jaipur. Advancing Research • Building Community • Shaping the Future of Embedded Computing.',
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'SIGBED ACM - Embedded Systems Innovation',
    description: 'ACM Special Interest Group on Embedded Systems at Manipal University Jaipur. Pioneering Innovation in Embedded Computing.',
  },
  
  // Additional Meta Tags
  keywords: ['SIGBED', 'ACM', 'Embedded Systems', 'Manipal University Jaipur', 'MUJ', 'Technology', 'Research', 'Innovation'],
  authors: [{ name: 'SIGBED ACM MUJ' }],
  creator: 'SIGBED ACM MUJ',
  publisher: 'SIGBED ACM MUJ',
  
  // Icons
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full w-full m-0 p-0 overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
