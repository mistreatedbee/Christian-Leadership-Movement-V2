'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/form/select-input';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';
import Link from 'next/link';
import { Search, Download, Eye } from 'lucide-react';
import { ApplicationStatus, ApplicationType } from '@/types';

export default function AdminApplicationsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  const { data: applications, isLoading } = useQuery({
    queryKey: ['admin', 'applications', statusFilter, typeFilter, search],
    queryFn: () =>
      api.getApplications({
        status: statusFilter !== 'ALL' ? statusFilter : undefined,
        type: typeFilter !== 'ALL' ? typeFilter : undefined,
        q: search || undefined,
        limit: 100,
      }),
  });

  const filteredApplications = applications?.data || [];

  const exportToCSV = () => {
    if (!filteredApplications.length) return;

    const headers = [
      'Reference Number',
      'Type',
      'Status',
      'Submitted',
      'Applicant Email',
      'Applicant Name',
    ];

    const rows = filteredApplications.map((app: any) => {
      const formData = app.formData || {};
      return [
        app.referenceNumber,
        app.applicationType,
        app.status,
        app.submittedAt ? formatDate(app.submittedAt, 'yyyy-MM-dd') : '',
        formData.email || '',
        app.applicationType === 'CLM_MEMBERSHIP'
          ? `${formData.firstName || ''} ${formData.lastName || ''}`
          : formData.fullName || '',
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `applications-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const downloadPDF = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}/pdf`);
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from Content-Disposition header
      const contentDisposition = response.headers.get('Content-Disposition');
      const filenameMatch = contentDisposition?.match(/filename="(.+)"/);
      const filename = filenameMatch 
        ? filenameMatch[1] 
        : `application-${applicationId}.pdf`;
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to download PDF. Please try again.');
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading applications...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-primary-dark mb-2">
            Application Management
          </h2>
          <p className="text-gray-600">Review, approve, and manage all applications</p>
        </div>
        <Button onClick={exportToCSV} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by reference, name, or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              label="Status"
              options={[
                { value: 'ALL', label: 'All Statuses' },
                ...Object.values(ApplicationStatus).map((s) => ({
                  value: s,
                  label: s.replace('_', ' '),
                })),
              ]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />

            <Select
              label="Type"
              options={[
                { value: 'ALL', label: 'All Types' },
                ...Object.values(ApplicationType).map((t) => ({
                  value: t,
                  label: t.replace('_', ' '),
                })),
              ]}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Applications ({filteredApplications.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-sm">Reference</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Applicant</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Submitted</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app: any) => {
                  const formData = app.formData || {};
                  const applicantName =
                    app.applicationType === 'CLM_MEMBERSHIP'
                      ? `${formData.firstName || ''} ${formData.lastName || ''}`.trim()
                      : formData.fullName || '';
                  const applicantEmail = formData.email || '';

                  return (
                    <tr key={app.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <Link
                          href={`/dashboard/admin/applications/${app.id}`}
                          className="text-accent-gold hover:underline font-medium"
                        >
                          {app.referenceNumber}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        {app.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'}
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-sm">{applicantName || 'N/A'}</p>
                          <p className="text-xs text-gray-500">{applicantEmail}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            app.status === 'APPROVED'
                              ? 'bg-green-100 text-green-800'
                              : app.status === 'PENDING'
                              ? 'bg-yellow-100 text-yellow-800'
                              : app.status === 'REJECTED'
                              ? 'bg-red-100 text-red-800'
                              : app.status === 'DRAFT'
                              ? 'bg-gray-100 text-gray-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {app.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {app.submittedAt ? formatDate(app.submittedAt, 'PPP') : '-'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Link href={`/dashboard/admin/applications/${app.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => downloadPDF(app.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredApplications.length === 0 && (
              <div className="text-center py-12 text-gray-600">
                No applications found
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

