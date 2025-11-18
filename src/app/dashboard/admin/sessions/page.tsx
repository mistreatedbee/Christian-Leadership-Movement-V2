'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';
import { Plus, Calendar, Users, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

export default function AdminSessionsPage() {

  const { data: sessionsResult, isLoading } = useQuery({
    queryKey: ['admin', 'sessions'],
    queryFn: () => api.getSessions(),
  });

  // Handle InsForge SDK response format - can be array or object with data property
  let sessions: unknown[] = [];
  if (Array.isArray(sessionsResult)) {
    sessions = sessionsResult;
  } else if (sessionsResult && typeof sessionsResult === 'object' && sessionsResult !== null) {
    const result = sessionsResult as { data?: unknown[] };
    if (result.data && Array.isArray(result.data)) {
      sessions = result.data;
    }
  }

  const upcomingSessions = sessions.filter(
    (s: any) => new Date(s.startDatetime) >= new Date() && !s.isCancelled
  );

  const pastSessions = sessions.filter(
    (s: any) => new Date(s.startDatetime) < new Date() || s.isCancelled
  );

  if (isLoading) {
    return <div className="text-center py-12">Loading sessions...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
            Session Management
          </h2>
          <p className="text-gray-600">Manage Bible School sessions</p>
        </div>
        <Link href="/dashboard/admin/sessions/new">
          <Button variant="accent">
            <Plus className="h-4 w-4 mr-2" />
            Create Session
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Sessions ({upcomingSessions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingSessions.map((session: any) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-primary-dark mb-1">{session.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(session.startDatetime, 'PPP p')}
                    </span>
                    {session.capacity && (
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        Capacity: {session.capacity}
                      </span>
                    )}
                    {session.meetingLink && (
                      <a
                        href={session.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-accent-gold hover:underline"
                      >
                        <LinkIcon className="h-4 w-4" />
                        Join Link
                      </a>
                    )}
                  </div>
                  {session.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {session.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Link href={`/dashboard/admin/sessions/${session.id}`}>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
            {upcomingSessions.length === 0 && (
              <p className="text-center py-8 text-gray-600">No upcoming sessions</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Past Sessions ({pastSessions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pastSessions.map((session: any) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg opacity-75"
              >
                <div>
                  <h3 className="font-semibold text-primary-dark mb-1">
                    {session.title}
                    {session.isCancelled && (
                      <span className="ml-2 text-xs text-red-600">(Cancelled)</span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {formatDate(session.startDatetime, 'PPP p')}
                  </p>
                </div>
                <Link href={`/dashboard/admin/sessions/${session.id}`}>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </Link>
              </div>
            ))}
            {pastSessions.length === 0 && (
              <p className="text-center py-8 text-gray-600">No past sessions</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

