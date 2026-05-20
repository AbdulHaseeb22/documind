import { type ReactNode } from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Toaster } from '@/components/ui/sonner';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-Inter'
});
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  ),
  title: 'DocuMind',
  description:
    'Chat with your documents using AI. Upload PDFs, ask questions, get instant answers.',
  openGraph: {
    title: 'DocuMind',
    description:
      'AI-powered document intelligence — chat with your docs using RAG & multi-LLM',
    siteName: 'DocuMind'
  },
  twitter: {
    title: 'DocuMind',
    description:
      'AI-powered document intelligence — chat with your docs using RAG & multi-LLM'
  }
};

export default async function RootLayout({
  children,
  modal
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors />
          {modal}
        </ThemeProvider>
      </body>
    </html>
  );
}
