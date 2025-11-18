'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { useAuth } from '@/hooks/useAuth';
import { Receipt, Download, CheckCircle, Clock, XCircle } from 'lucide-react';
import { DonationStatus } from '@/types';

export default function DonationsPage() {
  const { user } = useAuth();

  const { data: donationsResult, isLoading } = useQuery({
    queryKey: ['donations', user?.id],
    queryFn: () => api.getDonations({ userId: user?.id }),
    enabled: !!user,
  });

  // Handle InsForge SDK response format - can be array or object with data property
  let donations: unknown[] = [];
  if (Array.isArray(donationsResult)) {
    donations = donationsResult;
  } else if (donationsResult && typeof donationsResult === 'object' && donationsResult !== null) {
    const result = donationsResult as { data?: unknown[] };
    if (result.data && Array.isArray(result.data)) {
      donations = result.data;
    }
  }

  const totalDonated = donations.reduce((sum: number, d: any) => {
    if (d.status === 'SUCCEEDED') return sum + (d.amountCents || 0);
    return sum;
  }, 0);

  const successfulDonations = donations.filter(
    (d: any) => d.status === 'SUCCEEDED'
  );

  const pendingDonations = donations.filter(
    (d: any) => d.status === 'PENDING'
  );

  const getStatusIcon = (status: DonationStatus) => {
    switch (status) {
      case 'SUCCEEDED':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'PENDING':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'FAILED':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: DonationStatus) => {
    switch (status) {
      case 'SUCCEEDED':
        return 'bg-green-100 text-green-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'FAILED':
        return 'bg-red-100 text-red-800';
      case 'REFUNDED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading donations...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
          My Donations
        </h1>
        <p className="text-gray-600">View your donation history and receipts</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Donated</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-dark">
              {formatCurrency(totalDonated)}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              {successfulDonations.length} successful donation{successfulDonations.length !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">
              {pendingDonations.length}
            </p>
            <p className="text-sm text-gray-600 mt-2">Donations processing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>This Year</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-dark">
              {formatCurrency(
                successfulDonations
                  .filter((d: any) => {
                    const year = new Date(d.createdAt).getFullYear();
                    return year === new Date().getFullYear();
                  })
                  .reduce((sum: number, d: any) => sum + (d.amountCents || 0), 0)
              )}
            </p>
            <p className="text-sm text-gray-600 mt-2">Year-to-date total</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Donation History</CardTitle>
        </CardHeader>
        <CardContent>
          {donations && donations.length > 0 ? (
            <div className="space-y-4">
              {donations.map((donation: any) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    {getStatusIcon(donation.status)}
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="font-semibold text-primary-dark">
                          {formatCurrency(donation.amountCents, donation.currency)}
                        </p>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                            donation.status
                          )}`}
                        >
                          {donation.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span>{formatDate(donation.createdAt, 'PPP')}</span>
                        <span>•</span>
                        <span>{donation.provider}</span>
                        {donation.metadata?.message && (
                          <>
                            <span>•</span>
                            <span className="italic">"{donation.metadata.message}"</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {donation.receiptUrl && (
                      <a
                        href={donation.receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-gold hover:underline"
                      >
                        <Button variant="ghost" size="sm">
                          <Receipt className="h-4 w-4 mr-2" />
                          Receipt
                        </Button>
                      </a>
                    )}
                    {donation.status === 'SUCCEEDED' && !donation.receiptUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Generate receipt on demand
                          alert('Receipt generation will be available soon');
                        }}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download Receipt
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">You haven't made any donations yet.</p>
              <a href="/donate">
                <Button variant="accent">Make a Donation</Button>
              </a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

