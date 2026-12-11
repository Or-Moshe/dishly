import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Rubik } from 'next/font/google';
import { ToastProvider } from '@/state/ToastProvider';
import { AppStateProvider } from '@/state/AppStateProvider';
import { CatalogProvider } from '@/state/CatalogProvider';
import { getCatalog } from '@/lib/db/catalog';
import { AppShell } from '@/components/layout/AppShell';
import './globals.css';

const rubik = Rubik({ subsets: ['hebrew', 'latin'], weight: ['400', '500', '700'], variable: '--font-rubik' });

export const metadata: Metadata = {
  title: 'Dishly: רשת חברתית למתכונים',
  description: 'לגלות, לשמור ולשתף מתכונים בווידאו ובתמונות.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#C2410C',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const catalog = await getCatalog();
  return (
    <html lang="he" dir="rtl" className={rubik.variable}>
      <body>
        <ToastProvider>
          <CatalogProvider catalog={catalog}>
            <AppStateProvider>
              <AppShell>{children}</AppShell>
            </AppStateProvider>
          </CatalogProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
