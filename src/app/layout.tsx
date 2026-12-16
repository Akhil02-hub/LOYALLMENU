import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { BRAND } from '@/config/brand';
import { AppProviders } from '@/components/layout/AppProviders';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#173B31',
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.name} — ${BRAND.primaryMessage}`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.supportingMessage,
  applicationName: BRAND.name,
  keywords: [
    'restaurant digital menu India',
    'QR code menu Telangana',
    'digital loyalty card café India',
    'restaurant website Kodad',
    'Menu and Loyalty Combo QR',
    'loyallmenu',
  ],
  authors: [{ name: BRAND.displayName }],
  creator: BRAND.displayName,
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.primaryMessage}`,
    description: BRAND.supportingMessage,
    url: BRAND.siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.primaryMessage}`,
    description: BRAND.supportingMessage,
  },
  alternates: {
    canonical: BRAND.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-dvh flex-col bg-ivory font-sans text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory"
        >
          Skip to main content
        </a>
        <AppProviders>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
