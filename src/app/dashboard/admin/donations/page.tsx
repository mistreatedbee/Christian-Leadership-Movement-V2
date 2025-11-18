'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/form/select-input';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { Search, Download, Receipt } from 'lucide-react';
import { DonationStatus } from '@/types';

export default function AdminDonationsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const { data: donations, isLoading } = useQuery({
    queryKey: ['admin', 'donations', statusFilter, search],
    queryFn: () => api.getDonations(),
  });

  const filteredDonations =
    donations?.filter((d: any) => {
      if (statusFilter !== 'ALL' && d.status !== statusFilter) return false;
      if (search && !d.donorName.toLowerCase().includes(search.toLowerCase()) &&
          !d.donorEmail.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    }) || [];

  const totalAmount = filteredDonations.reduce((sum: number, d: any) => {
    if (d.status === 'SUCCEEDED') return sum + (d.amountCents || 0);
    return sum;
  }, 0);

  const exportToCSV = () => {
    if (!filteredDonations.length) return;

    const headers = [
      'Date',
      'Donor Name',
      'Donor Email',
      'Amount',
      'Currency',
      'Provider',
      'Status',
      'Reference',
    ];

    const rows = filteredDonations.map((d: any) => [
      formatDate(d.createdAt, 'yyyy-MM-dd'),
      d.donorName,
      d.donorEmail,
      (d.amountCents / 100).toFixed(2),
      d.currency,
      d.provider,
      d.status,
      d.providerPaymentId,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `donations-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading donations...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
            Donation Management
          </h2>
          <p className="text-gray-600">View and manage all donations</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-2xl font-bold text-primary-dark">{formatCurrency(totalAmount)}</p>
          </div>
          <Button onClick={exportToCSV} variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by donor name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              label="Status"
              options={[
                { value: 'ALL', label: 'All Statuses' },
                ...Object.values(DonationStatus).map((s) => ({
                  value: s,
                  label: s,
                })),
              ]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Donations ({filteredDonations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-sm">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Donor</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Provider</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((donation: any) => (
                  <tr key={donation.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm">
                      {formatDate(donation.createdAt, 'PPP')}
                    </td>
                    <td className="py-3 px-4 font-medium">{donation.donorName}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{donation.donorEmail}</td>
                    <td className="py-3 px-4 font-medium">
                      {formatCurrency(donation.amountCents, donation.currency)}
                    </td>
                    <td className="py-3 px-4 text-sm">{donation.provider}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          donation.status === 'SUCCEEDED'
                            ? 'bg-green-100 text-green-800'
                            : donation.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-800'
                            : donation.status === 'FAILED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {donation.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {donation.receiptUrl && (
                        <a
                          href={donation.receiptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-gold hover:underline"
                        >
                          <Receipt className="h-4 w-4" />
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredDonations.length === 0 && (
              <div className="text-center py-12 text-gray-600">No donations found</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

