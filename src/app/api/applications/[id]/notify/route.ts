import { NextRequest, NextResponse } from 'next/server';
import { api } from '@/lib/api';
import { sendEmail } from '@/lib/email-templates';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action, adminNotes } = body;

    // Get application data
    const application = await api.getApplication(id);
    
    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    const formData = application.formData || {};
    const applicantEmail = formData.email;
    const applicantFirstName = formData.firstName || formData.fullName?.split(' ')[0] || 'Applicant';

    if (!applicantEmail) {
      return NextResponse.json({ error: 'Applicant email not found' }, { status: 400 });
    }

    let emailTemplate: keyof typeof import('@/lib/email-templates').emailTemplates;
    const emailData = {
      referenceNumber: application.referenceNumber || '',
      applicationType: application.applicationType || '',
      firstName: applicantFirstName || '',
      applicantFirstName: applicantFirstName || '',
      adminNotes: adminNotes || '',
      submittedAt: application.submittedAt ? new Date(application.submittedAt).getTime() : Date.now(),
    };

    // Determine email template based on action
    if (action === 'APPROVED') {
      emailTemplate = 'applicationApproved';
    } else if (action === 'REJECTED') {
      emailTemplate = 'applicationRejected';
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    // Send email
    await sendEmail(applicantEmail, emailTemplate, emailData);

    // Also create in-app notification
    if (application.userId) {
      try {
        await api.createNotification({
          userId: application.userId,
          type: `APPLICATION_${action}`,
          title: `Application ${action}`,
          message: `Your application ${application.referenceNumber} has been ${action.toLowerCase()}.`,
          data: {
            applicationId: id,
            referenceNumber: application.referenceNumber,
          },
        });
      } catch (error) {
        console.error('Error creating notification:', error);
        // Don't fail the request if notification creation fails
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Error sending notification:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Failed to send notification', details: errorMessage },
      { status: 500 }
    );
  }
}

