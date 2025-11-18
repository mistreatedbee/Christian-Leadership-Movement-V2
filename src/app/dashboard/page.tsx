'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function DashboardPage() {
  const { user } = useAuth();

  const { data: applications = [] } = useQuery({
    queryKey: ['applications', user?.id],
    queryFn: () => api.getApplications({ userId: user?.id, limit: 5 }),
    enabled: !!user,
  });

  const { data: sessions = [] } = useQuery({
    queryKey: ['sessions', 'upcoming'],
    queryFn: () => api.getSessions({ upcoming: true }),
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          Welcome back, {user?.firstName || 'Member'}!
        </h1>
        <p className="text-gray-600">Here's an overview of your activities</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-dark mb-2">
              {applications.length || 0}
            </p>
            <p className="text-sm text-gray-600 mb-4">Total applications</p>
            <Link href="/dashboard/applications">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-dark mb-2">
              {sessions.length || 0}
            </p>
            <p className="text-sm text-gray-600 mb-4">Next 7 days</p>
            <Link href="/dashboard/bible-sessions">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Link href="/dashboard/applications/submit?type=CLM_MEMBERSHIP">
                <Button variant="primary" size="sm" className="w-full">
                  Apply for CLM Membership
                </Button>
              </Link>
              <Link href="/dashboard/applications/submit?type=BIBLE_SCHOOL">
                <Button variant="accent" size="sm" className="w-full">
                  Apply for Bible School
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {applications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {applications.map((app: any) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-primary-dark">
                      {app.referenceNumber}
                    </p>
                    <p className="text-sm text-gray-600">{app.applicationType}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        app.status === 'APPROVED'
                          ? 'bg-green-100 text-green-800'
                          : app.status === 'REJECTED'
                          ? 'bg-red-100 text-red-800'
                          : app.status === 'PENDING'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {app.status}
                    </span>
                    <Link href={`/dashboard/applications/${app.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

