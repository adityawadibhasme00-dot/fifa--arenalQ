import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/providers/app-provider';

export const metadata: Metadata = {
  title: 'ArenalQ · AI Operating System for FIFA World Cup 2026',
  description: 'Production-style full-stack AI web application for crowd, transport, medical, fan and venue operations.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
