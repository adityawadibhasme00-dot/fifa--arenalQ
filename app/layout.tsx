import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/providers/app-provider';

export const metadata: Metadata = {
  title: 'ArenalQ · AI Operating System for FIFA World Cup 2026',
  description: 'Production-style full-stack AI web application for crowd, transport, medical, fan and venue operations. Sharp-edge design: flat ink, warm stone and signal orange only.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
