'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function AdminPartnersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
            Partner Management
          </h2>
          <p className="text-gray-600">Manage partners and sponsors</p>
        </div>
        <Link href="/dashboard/admin/partners/new">
          <Button variant="accent">
            <Plus className="h-4 w-4 mr-2" />
            Add Partner
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Partners</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-gray-600">
            Partner management functionality will be implemented here.
            Allow adding, editing, and managing partners with logos and information.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

