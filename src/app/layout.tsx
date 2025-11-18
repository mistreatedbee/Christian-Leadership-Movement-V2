import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Providers } from './providers';
import '@/styles/globals.css';
import Link from 'next/link';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Christian Leadership Movement | CLM Platform',
  description:
    'Join the Christian Leadership Movement - Apply for membership, enroll in Bible School, and grow in leadership.',
  keywords: ['Christian', 'Leadership', 'Bible School', 'Ministry', 'Ordination'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-hero-gradient text-clm-light">
        {/* subtle radial glow overlay (brand gold) */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              'radial-gradient(circle at 20% 10%, rgba(212,165,39,0.08), transparent 25%)',
          }}
        />

        {/* global header (simple, replaceable) */}
        <header className="w-full py-4">
          <div className="container mx-auto flex items-center justify-between gap-6 px-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/90 flex items-center justify-center shadow-card">
                <span className="text-clm-primary font-display font-bold">CLM</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight">Christian Leadership Movement</h1>
                <p className="text-sm text-clm-light/70">South Africa</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/events" className="hover:underline">Events</Link>
              <Link href="/bible-school" className="hover:underline">Bible School</Link>
              <Link href="/donate" className="btn btn-outline">Donate</Link>
            </nav>
          </div>
        </header>

        {/* main content area */}
        <main className="relative z-10">
          <div className="container mx-auto px-4">
            <div className="w-full max-w-6xl mx-auto">{children}</div>
          </div>
        </main>

        {/* global footer (simple, replaceable) */}
        <footer className="mt-12 py-8">
          <div className="container mx-auto px-4 text-center text-sm text-clm-light/70">
            © {new Date().getFullYear()} Christian Leadership Movement. All rights reserved.
          </div>
        </footer>

        <Providers />
      </body>
    </html>
  );
}
