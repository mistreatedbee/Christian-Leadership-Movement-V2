'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';
import { formatCurrency } from '@/utils/helpers';
import { Users, FileText, Calendar, DollarSign } from 'lucide-react';

export default function AdminDashboardPage() {
  const { data: applications } = useQuery({
    queryKey: ['admin', 'applications'],
    queryFn: () => api.getApplications({ limit: 100 }),
  });

  const { data: sessions } = useQuery({
    queryKey: ['admin', 'sessions'],
    queryFn: () => api.getSessions({ upcoming: true }),
  });

  const { data: donations } = useQuery({
    queryKey: ['admin', 'donations'],
    queryFn: () => api.getDonations(),
  });

  const pendingApplications =
    applications?.data?.filter((app: any) => app.status === 'PENDING') || [];
  const upcomingSessions = sessions?.filter(
    (s: any) => new Date(s.startDatetime) >= new Date() && !s.isCancelled
  ) || [];
  const totalDonations =
    donations?.reduce((sum: number, d: any) => {
      if (d.status === 'SUCCEEDED') return sum + (d.amountCents || 0);
      return sum;
    }, 0) || 0;

  const stats = [
    {
      title: 'Pending Applications',
      value: pendingApplications.length,
      icon: FileText,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      title: 'Upcoming Sessions',
      value: upcomingSessions.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Total Donations',
      value: formatCurrency(totalDonations),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Total Users',
      value: 'N/A',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
          Admin Overview
        </h2>
        <p className="text-gray-600">Key metrics and statistics</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-primary-dark">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            {applications?.data?.slice(0, 5).map((app: any) => (
              <div
                key={app.id}
                className="flex items-center justify-between py-3 border-b last:border-0"
              >
                <div>
                  <p className="font-medium text-primary-dark">{app.referenceNumber}</p>
                  <p className="text-sm text-gray-600">{app.applicationType}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    app.status === 'APPROVED'
                      ? 'bg-green-100 text-green-800'
                      : app.status === 'PENDING'
                      ? 'bg-yellow-100 text-yellow-800'
                      : app.status === 'REJECTED'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
            {(!applications?.data || applications.data.length === 0) && (
              <p className="text-sm text-gray-600 text-center py-4">No applications yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingSessions.slice(0, 5).map((session: any) => (
              <div key={session.id} className="py-3 border-b last:border-0">
                <p className="font-medium text-primary-dark">{session.title}</p>
                <p className="text-sm text-gray-600">
                  {new Date(session.startDatetime).toLocaleDateString()}
                </p>
              </div>
            ))}
            {upcomingSessions.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-4">No upcoming sessions</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

