'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';

export default function ApplicationsPage() {
  const { user } = useAuth();

  const { data: applicationsResult = [], isLoading } = useQuery({
    queryKey: ['applications', user?.id],
    queryFn: () => api.getApplications({ userId: user?.id }),
    enabled: !!user,
  });

  // Handle InsForge SDK response format - can be array or object with data property
  let applications: unknown[] = [];
  if (Array.isArray(applicationsResult)) {
    applications = applicationsResult;
  } else if (applicationsResult && typeof applicationsResult === 'object' && applicationsResult !== null) {
    const result = applicationsResult as { data?: unknown[] };
    if (result.data && Array.isArray(result.data)) {
      applications = result.data;
    }
  }

  if (isLoading) {
    return <div>Loading applications...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
            My Applications
          </h1>
          <p className="text-gray-600">View and track your application status</p>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard/applications/submit?type=CLM_MEMBERSHIP">
            <Button variant="primary">CLM Membership</Button>
          </Link>
          <Link href="/dashboard/applications/submit?type=BIBLE_SCHOOL">
            <Button variant="accent">Bible School</Button>
          </Link>
        </div>
      </div>

      {applications.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600 mb-4">You haven't submitted any applications yet.</p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard/applications/submit?type=CLM_MEMBERSHIP">
                <Button variant="primary">Apply for CLM Membership</Button>
              </Link>
              <Link href="/dashboard/applications/submit?type=BIBLE_SCHOOL">
                <Button variant="accent">Apply for Bible School</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app: any) => (
            <Card key={app.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-primary-dark mb-2">
                      {app.referenceNumber}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {app.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'}
                    </p>
                    {app.submittedAt && (
                      <p className="text-xs text-gray-500">
                        Submitted: {formatDate(app.submittedAt, 'PPP')}
                      </p>
                    )}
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
                          : app.status === 'DRAFT'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {app.status.replace('_', ' ')}
                    </span>
                    <Link href={`/dashboard/applications/${app.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

