import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/utils/helpers';

async function getEvents() {
  // This would fetch from API in real implementation
  return [];
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <h1 className="text-5xl font-display font-bold mb-12 text-primary-dark text-center">
        Upcoming Events
      </h1>

      {events.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 mb-8">
            No upcoming events at this time. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event: any) => (
            <Card key={event.id}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {formatDate(event.startDatetime, 'PPP')}
                </p>
                {event.location && (
                  <p className="text-sm text-gray-500 mb-4">{event.location}</p>
                )}
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

