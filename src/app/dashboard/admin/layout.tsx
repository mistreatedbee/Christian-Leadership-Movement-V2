'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.push('/dashboard');
    }
  }, [loading, isAdmin, router]);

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

  if (!isAdmin) {
    return null;
  }

  const adminNavItems = [
    { href: '/dashboard/admin', label: 'Overview' },
    { href: '/dashboard/admin/applications', label: 'Applications' },
    { href: '/dashboard/admin/users', label: 'Users' },
    { href: '/dashboard/admin/sessions', label: 'Sessions' },
    { href: '/dashboard/admin/events', label: 'Events' },
    { href: '/dashboard/admin/donations', label: 'Donations' },
    { href: '/dashboard/admin/partners', label: 'Partners' },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-display font-bold text-primary-dark mb-4">Admin Dashboard</h1>
        <nav className="flex gap-6 flex-wrap">
          {adminNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-gold border-b-2 border-transparent hover:border-accent-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {children}
    </div>
  );
}

