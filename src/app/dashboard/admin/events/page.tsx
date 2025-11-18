'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function AdminEventsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
            Event Management
          </h2>
          <p className="text-gray-600">Manage all events</p>
        </div>
        <Link href="/dashboard/admin/events/new">
          <Button variant="accent">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Events</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-gray-600">
            Event management functionality will be implemented here.
            Similar to sessions management, allowing creation, editing, and management of events.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

