"use client";

import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { ToastProvider } from '@/components/ui/toast';
import { Toaster } from '@/components/ui/toaster';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ToastProvider>
      <Component {...pageProps} />
      <Toaster />
    </ToastProvider>
  );
}