'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';
import { useAuth } from '@/hooks/useAuth';
import { CalendarInviteButton } from '@/components/sessions/calendar-invite-button';
import { Calendar, Users, Link as LinkIcon, CheckCircle } from 'lucide-react';

export default function BibleSessionsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: sessionsResult, isLoading } = useQuery({
    queryKey: ['sessions', 'upcoming'],
    queryFn: () => api.getSessions({ upcoming: true }),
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

  const { data: myAttendance } = useQuery({
    queryKey: ['attendance', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      // Fetch user's attendance records - TODO: Add API method for this
      // For now, return empty array
      return [];
    },
    enabled: !!user,
  });

  const registerMutation = useMutation({
    mutationFn: (sessionId: string) => api.registerForSession(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      queryClient.invalidateQueries({ queryKey: ['attendance', user?.id] });
    },
  });

  const isRegistered = (sessionId: string) => {
    return myAttendance?.includes(sessionId) || false;
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading sessions...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          Bible School Sessions
        </h1>
        <p className="text-gray-600">Register for upcoming sessions and access materials</p>
      </div>

      {sessions && sessions.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {sessions.map((session: any) => {
            const registered = isRegistered(session.id);
            const isPast = new Date(session.startDatetime) < new Date();

            return (
              <Card key={session.id} className={isPast ? 'opacity-75' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="flex-1">{session.title}</CardTitle>
                    {registered && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {session.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {session.description}
                    </p>
                  )}

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {formatDate(session.startDatetime, 'PPP')} at{' '}
                        {formatDate(session.startDatetime, 'p')}
                      </span>
                    </div>

                    {session.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="font-medium">Location:</span>
                        <span>{session.location}</span>
                      </div>
                    )}

                    {session.capacity && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Users className="h-4 w-4" />
                        <span>Capacity: {session.capacity}</span>
                      </div>
                    )}

                    {session.meetingType && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="font-medium">Type:</span>
                        <span>{session.meetingType.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                  </div>

                  {session.meetingLink && (
                    <div className="mb-4">
                      <a
                        href={session.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent-gold hover:underline text-sm font-medium"
                      >
                        <LinkIcon className="h-4 w-4" />
                        Join Session
                      </a>
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-4 border-t">
                    {!isPast && !registered && (
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() => registerMutation.mutate(session.id)}
                        disabled={registerMutation.isPending}
                      >
                        {registerMutation.isPending ? 'Registering...' : 'Register'}
                      </Button>
                    )}
                    {registered && (
                      <span className="text-sm text-green-600 font-medium">
                        Registered
                      </span>
                    )}
                    <CalendarInviteButton
                      session={session}
                      userEmail={user?.email}
                      userName={user?.firstName}
                    />
                  </div>

                  {session.materials && session.materials.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-medium mb-2">Materials:</p>
                      <div className="space-y-1">
                        {session.materials.map((material: any, index: number) => (
                          <a
                            key={index}
                            href={material.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-accent-gold hover:underline block"
                          >
                            {material.fileName}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">No upcoming sessions scheduled.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

