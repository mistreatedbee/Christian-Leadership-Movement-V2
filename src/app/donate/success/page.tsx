'use client';

import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatCurrency } from '@/utils/helpers';
import { CheckCircle2, Download } from 'lucide-react';
import Link from 'next/link';

export default function DonationSuccessPage() {
  const searchParams = useSearchParams();
  const donationId = searchParams.get('donationId');

  const { data: donation, isLoading } = useQuery({
    queryKey: ['donation', donationId],
    queryFn: async () => {
      if (!donationId) return null;
      const donations = await api.getDonations();
      return donations.find((d: any) => d.id === donationId);
    },
    enabled: !!donationId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p>Processing...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light px-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-3xl font-display font-bold text-primary-dark mb-2">
            Thank You!
          </h1>
          <p className="text-gray-600 mb-6">
            Your donation has been received successfully.
          </p>

          {donation && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-left">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-semibold">
                    {formatCurrency(donation.amountCents, donation.currency)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`font-semibold ${
                      donation.status === 'SUCCEEDED' ? 'text-green-600' : 'text-yellow-600'
                    }`}
                  >
                    {donation.status}
                  </span>
                </div>
                {donation.receiptUrl && (
                  <div className="pt-4 border-t">
                    <a
                      href={donation.receiptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent-gold hover:underline"
                    >
                      <Download className="h-4 w-4" />
                      Download Receipt
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          <p className="text-sm text-gray-600 mb-6">
            Your support helps us train and empower Christian leaders who are
            transforming communities through biblical principles.
          </p>

          <div className="flex gap-4 justify-center">
            <Link href="/dashboard/donations">
              <Button variant="outline">View Donations</Button>
            </Link>
            <Link href="/">
              <Button variant="primary">Return Home</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

