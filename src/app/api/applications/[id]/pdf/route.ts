import { NextRequest, NextResponse } from 'next/server';
import { generateApplicationPDF } from '@/lib/pdf-generator';
import { api } from '@/lib/api';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Get application data
    const application = await api.getApplication(id);

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    // Generate PDF
    const pdfBlob = generateApplicationPDF({
      referenceNumber: application.referenceNumber,
      applicationType: application.applicationType as 'CLM_MEMBERSHIP' | 'BIBLE_SCHOOL',
      submittedAt: application.submittedAt || undefined,
      formData: application.formData,
      attachments: application.attachments || [],
    });

    // Convert blob to buffer
    const arrayBuffer = await pdfBlob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Generate filename
    const formData = application.formData || {};
    const lastName = application.applicationType === 'CLM_MEMBERSHIP'
      ? formData.lastName || 'Applicant'
      : formData.fullName?.split(' ').pop() || 'Applicant';
    const prefix = application.applicationType === 'CLM_MEMBERSHIP' ? 'CLM' : 'BIBLESCHOOL';
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const filename = `${prefix}_APPLICATION_${application.referenceNumber}_${lastName}_${date}.pdf`;

    // Return PDF
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.length.toString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF', details: error.message },
      { status: 500 }
    );
  }
}

