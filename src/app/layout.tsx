import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import './portfolio.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { getSiteUrl, isIndexable, portfolioTitle, portfolioDescription } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: portfolioTitle, template: '%s | Tharshan R' },
  description: portfolioDescription,
  authors: [{ name: 'Tharshan R', url: 'https://github.com/tharshanr81' }],
  creator: 'Tharshan R',
  robots: { index: isIndexable(), follow: isIndexable() },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || '38anBC2whl4qaJXxtC359PS8JZi2eIkexxnlN1rBuFE',
  },
  icons: { icon: '/circle-t.png' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} font-sans min-h-screen bg-canvas text-primary transition-colors duration-300`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
