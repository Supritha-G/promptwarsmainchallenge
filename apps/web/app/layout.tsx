import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Monsoon Mitra — Monsoon Preparedness & Citizen Assistance',
  description:
    'GenAI-powered monsoon preparedness plans, weather-aware guidance, checklists, travel advisories, and multilingual safety assistance.',
};

const NO_FLASH_THEME_SCRIPT = `
  try {
    var stored = localStorage.getItem('monsoon:theme');
    if (stored === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {NO_FLASH_THEME_SCRIPT}
        </Script>
      </head>
      <body className="min-h-screen bg-gradient-to-b from-monsoon-50 via-white to-white font-sans text-slate-900 antialiased dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 dark:text-slate-100">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>
          <main id="main-content">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
