'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate, formatCurrency } from '@/utils/helpers';
import { Calendar, MapPin, Link as LinkIcon, Ticket } from 'lucide-react';
import Link from 'next/link';

export default function EventsPage() {
  // This would fetch events from API
  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      // TODO: Implement events API method
      return [];
    },
  });

  const upcomingEvents = events.filter((event: any) => {
    return new Date(event.startDatetime) >= new Date();
  });

  const pastEvents = events.filter((event: any) => {
    return new Date(event.startDatetime) < new Date();
  });

  if (isLoading) {
    return <div className="text-center py-12">Loading events...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          Events
        </h1>
        <p className="text-gray-600">Browse and register for upcoming events</p>
      </div>

      {upcomingEvents.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-primary-dark mb-4">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event: any) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                {event.posterUrl && (
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                    <img
                      src={event.posterUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {formatDate(event.startDatetime, 'PPP')} at{' '}
                        {formatDate(event.startDatetime, 'p')}
                      </span>
                    </div>

                    {event.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    )}

                    {event.meetingLink && (
                      <div className="flex items-center gap-2 text-sm">
                        <LinkIcon className="h-4 w-4 text-accent-gold" />
                        <a
                          href={event.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-gold hover:underline"
                        >
                          Join Online
                        </a>
                      </div>
                    )}

                    {event.ticketing?.paid && (
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
                        <Ticket className="h-4 w-4" />
                        <span>
                          {formatCurrency(
                            event.ticketing.priceCents || 0,
                            event.ticketing.currency || 'ZAR'
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  {event.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {event.description}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <Link href={`/dashboard/events/${event.id}`} className="flex-1">
                      <Button variant="primary" size="sm" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    {event.ticketing?.paid && (
                      <Button variant="accent" size="sm">
                        Buy Ticket
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-primary-dark mb-4">Past Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.slice(0, 6).map((event: any) => (
              <Card key={event.id} className="opacity-75">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    {formatDate(event.startDatetime, 'PPP')}
                  </p>
                  {event.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {event.description}
                    </p>
                  )}
                  <Link href={`/dashboard/events/${event.id}`} className="mt-4 inline-block">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {events.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600 mb-4">No events scheduled at this time.</p>
            <p className="text-sm text-gray-500">
              Check back soon for upcoming events and activities.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

