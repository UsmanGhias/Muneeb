import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://muneebhaider.vercel.app'),
  title: 'Muhammad Muneeb | Senior Full Stack Developer & Web Architect',
  description:
    'Senior Full Stack Developer and Web Application Architect building reliable web platforms, ERP systems, and cloud backends using React, Next.js, Node.js, and PostgreSQL.',
  keywords: [
    'Senior Full Stack Developer',
    'Web Application Architect',
    'Software Engineer',
    'React.js',
    'Next.js',
    'Node.js',
    'TypeScript',
    'Python',
    'Django',
    'Cloud Architecture',
    'Muhammad Muneeb',
  ],
  authors: [{ name: 'Muhammad Muneeb' }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Muhammad Muneeb | Senior Full Stack Developer & Web Architect',
    description:
      'Senior Full Stack Developer building enterprise SaaS, ERP systems, and high-availability cloud solutions using Next.js, Node.js, and PostgreSQL.',
    type: 'website',
    images: ['/profile.jpeg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


