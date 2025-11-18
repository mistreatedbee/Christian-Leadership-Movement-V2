'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Navbar } from '@/components/layout/navbar';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <nav className="mb-8 border-b border-gray-200">
          <div className="flex gap-6">
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
            >
              Overview
            </Link>
            <Link
              href="/dashboard/applications"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
            >
              Applications
            </Link>
            <Link
              href="/dashboard/bible-sessions"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
            >
              Bible Sessions
            </Link>
            <Link
              href="/dashboard/events"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
            >
              Events
            </Link>
            <Link
              href="/dashboard/donations"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
            >
              Donations
            </Link>
            {user?.role === 'ADMIN' || user?.role === 'MODERATOR' ? (
              <Link
                href="/dashboard/admin"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold"
              >
                Admin
              </Link>
            ) : null}
          </div>
        </nav>
        {children}
      </div>
    </>
  );
}

