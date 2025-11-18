'use client';

import { use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';
import { CheckCircle2 } from 'lucide-react';

export default function ApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const success = searchParams.get('success') === 'true';

  const { data: application, isLoading } = useQuery({
    queryKey: ['application', id],
    queryFn: () => api.getApplication(id),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p>Loading application...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Application Not Found</h1>
          <Button onClick={() => router.push('/dashboard/applications')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const formData = application.formData || {};

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {success && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-800">Application Submitted Successfully!</h3>
                <p className="text-sm text-green-700">
                  Your application has been received. We'll review it and get back to you soon.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-display font-bold text-primary-dark mb-2">
            {application.referenceNumber}
          </h1>
          <p className="text-gray-600">
            {application.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'} Application
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              application.status === 'APPROVED'
                ? 'bg-green-100 text-green-800'
                : application.status === 'REJECTED'
                ? 'bg-red-100 text-red-800'
                : application.status === 'PENDING'
                ? 'bg-yellow-100 text-yellow-800'
                : application.status === 'DRAFT'
                ? 'bg-gray-100 text-gray-800'
                : 'bg-blue-100 text-blue-800'
            }`}
          >
            {application.status.replace('_', ' ')}
          </span>
          <Button variant="outline" onClick={() => router.push('/dashboard/applications')}>
            Back to Applications
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Submitted</p>
                <p className="font-medium">
                  {application.submittedAt
                    ? formatDate(application.submittedAt, 'PPP')
                    : 'Not yet submitted'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="font-medium">{formatDate(application.createdAt, 'PPP')}</p>
              </div>
            </div>

            {application.applicationType === 'CLM_MEMBERSHIP' && (
              <>
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-4">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Name</p>
                      <p className="font-medium">
                        {formData.firstName} {formData.middleName} {formData.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Email</p>
                      <p className="font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Phone</p>
                      <p className="font-medium">{formData.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Province</p>
                      <p className="font-medium">{formData.province}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-4">Ministry Involvement</h3>
                  <div className="text-sm space-y-2">
                    <div>
                      <p className="text-gray-600">Current Ministry</p>
                      <p className="font-medium">{formData.currentMinistryName || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Ministry Types</p>
                      <p className="font-medium">
                        {Array.isArray(formData.ministryType)
                          ? formData.ministryType.join(', ')
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {application.applicationType === 'BIBLE_SCHOOL' && (
              <>
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-4">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Full Name</p>
                      <p className="font-medium">{formData.fullName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Email</p>
                      <p className="font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Contact Number</p>
                      <p className="font-medium">{formData.contactNumber}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Registration Option</p>
                      <p className="font-medium">
                        {formData.registrationOption === 'withACRP'
                          ? 'With ACRP'
                          : 'Without ACRP'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-4">Spiritual Background</h3>
                  <div className="text-sm space-y-2">
                    <div>
                      <p className="text-gray-600">Attends Local Church</p>
                      <p className="font-medium">
                        {formData.attendLocalChurch ? 'Yes' : 'No'}
                      </p>
                    </div>
                    {formData.churchName && (
                      <div>
                        <p className="text-gray-600">Church Name</p>
                        <p className="font-medium">{formData.churchName}</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {application.attachments && application.attachments.length > 0 && (
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Attachments</h3>
                <div className="space-y-2">
                  {application.attachments.map((attachment: any, index: number) => (
                    <a
                      key={index}
                      href={attachment.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-accent-gold hover:underline"
                    >
                      {attachment.fileName}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {application.adminNotes && (
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Admin Notes</h3>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {application.adminNotes}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

