import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Muhammad Muneeb (BSSE) - Senior Full Stack Developer Resume',
  description:
    'Resume of Muhammad Muneeb (BSSE): Senior Full Stack Developer with 4+ years of experience in React, Next.js, Node.js, and PostgreSQL.',
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Muhammad Muneeb (BSSE) - Senior Full Stack Developer Resume',
    description:
      'Explore Muhammad Muneeb\'s experience at Axiom Digital Solutions, CloudBridge Technologies, PUCIT software engineering education, and key enterprise case studies.',
    type: 'website',
    url: '/resume',
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
