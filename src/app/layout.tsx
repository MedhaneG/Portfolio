import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Medhanye Gebremedhin | Senior Full-Stack Software Engineer',
  description: 'Senior full-stack engineer specializing in scalable SaaS platforms, AI-powered automation, and seamless integrations that drive real business outcomes.',
  openGraph: {
    title: 'Medhanye Gebremedhin | Senior Full-Stack Software Engineer',
    description: 'Building scalable platforms, AI automation, and seamless integrations.',
    url: 'https://medhanye.vercel.app',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
