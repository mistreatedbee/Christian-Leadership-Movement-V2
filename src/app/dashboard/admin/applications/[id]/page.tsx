'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TextArea } from '@/components/form/textarea-input';
import { api } from '@/lib/api';
import { formatDate } from '@/utils/helpers';
import { useState } from 'react';
import { CheckCircle2, XCircle, MessageSquare, Download } from 'lucide-react';
import { ApplicationStatus } from '@/types';

export default function AdminApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [adminNotes, setAdminNotes] = useState('');
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  const { data: application, isLoading } = useQuery({
    queryKey: ['admin', 'application', id],
    queryFn: () => api.getApplication(id),
  });

  const updateMutation = useMutation({
    mutationFn: (updates: { status?: string; adminNotes?: string }) =>
      api.updateApplication(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'application', id] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'applications'] });
      setShowApproveModal(false);
      setShowRejectModal(false);
      setAdminNotes('');
    },
  });

  const handleApprove = async () => {
    updateMutation.mutate({
      status: ApplicationStatus.APPROVED,
      adminNotes: adminNotes || undefined,
    });
    
    // Send email notification
    try {
      await fetch(`/api/applications/${id}/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'APPROVED', adminNotes: adminNotes || '' }),
      });
    } catch (error) {
      console.error('Error sending email notification:', error);
    }
  };

  const handleReject = async () => {
    if (!adminNotes.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    updateMutation.mutate({
      status: ApplicationStatus.REJECTED,
      adminNotes,
    });
    
    // Send email notification
    try {
      await fetch(`/api/applications/${id}/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'REJECTED', adminNotes }),
      });
    } catch (error) {
      console.error('Error sending email notification:', error);
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading application...</div>;
  }

  if (!application) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Application Not Found</h2>
        <Button onClick={() => router.push('/dashboard/admin/applications')}>
          Go Back
        </Button>
      </div>
    );
  }

  const formData = application.formData || {};

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display font-bold text-primary-dark mb-2">
            {application.referenceNumber}
          </h2>
          <p className="text-gray-600">
            {application.applicationType === 'CLM_MEMBERSHIP'
              ? 'CLM Membership Application'
              : 'Bible School Application'}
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
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {application.status.replace('_', ' ')}
          </span>
          <Button variant="outline" size="sm" onClick={() => router.push('/dashboard/admin/applications')}>
            Back to Applications
          </Button>
        </div>
      </div>

      {application.status === 'PENDING' && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Button
                variant="accent"
                onClick={() => setShowApproveModal(true)}
                disabled={updateMutation.isPending}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve
              </Button>
              <Button
                variant="danger"
                onClick={() => setShowRejectModal(true)}
                disabled={updateMutation.isPending}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  updateMutation.mutate({
                    status: ApplicationStatus.UNDER_REVIEW,
                    adminNotes: adminNotes || undefined,
                  });
                }}
                disabled={updateMutation.isPending}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Mark Under Review
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {showApproveModal && (
        <Card>
          <CardHeader>
            <CardTitle>Approve Application</CardTitle>
          </CardHeader>
          <CardContent>
            <TextArea
              label="Admin Notes (Optional)"
              rows={4}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add any notes for the applicant..."
            />
            <div className="flex gap-4 mt-4">
              <Button
                variant="accent"
                onClick={handleApprove}
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? 'Approving...' : 'Confirm Approval'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowApproveModal(false);
                  setAdminNotes('');
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {showRejectModal && (
        <Card>
          <CardHeader>
            <CardTitle>Reject Application</CardTitle>
          </CardHeader>
          <CardContent>
            <TextArea
              label="Reason for Rejection *"
              rows={4}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Please provide a reason for rejection..."
              required
            />
            <div className="flex gap-4 mt-4">
              <Button
                variant="danger"
                onClick={handleReject}
                disabled={updateMutation.isPending || !adminNotes.trim()}
              >
                {updateMutation.isPending ? 'Rejecting...' : 'Confirm Rejection'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowRejectModal(false);
                  setAdminNotes('');
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Application Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Submitted</p>
                <p className="font-medium">
                  {application.submittedAt
                    ? formatDate(application.submittedAt, 'PPP')
                    : 'Not yet submitted'}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Created</p>
                <p className="font-medium">{formatDate(application.createdAt, 'PPP')}</p>
              </div>
              {application.reviewedAt && (
                <div>
                  <p className="text-gray-600">Reviewed</p>
                  <p className="font-medium">{formatDate(application.reviewedAt, 'PPP')}</p>
                </div>
              )}
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold mb-4">Form Data</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                  {JSON.stringify(formData, null, 2)}
                </pre>
              </div>
            </div>

            {application.attachments && application.attachments.length > 0 && (
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Attachments</h3>
                <div className="space-y-2">
                  {application.attachments.map((attachment: any, index: number) => (
                    <a
                      key={index}
                      href={attachment.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <span className="text-sm text-accent-gold hover:underline">
                        {attachment.fileName}
                      </span>
                      <Download className="h-4 w-4 text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {application.adminNotes && (
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Admin Notes</h3>
                <p className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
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

