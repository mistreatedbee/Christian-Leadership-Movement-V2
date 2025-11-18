import { NextRequest, NextResponse } from 'next/server';
import jsPDF from 'jspdf';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/utils/helpers';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Get donation data
    const donations = await api.getDonations();
    const donation = donations.find((d: any) => d.id === id);

    if (!donation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    // Generate PDF receipt
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = margin;

    // Header
    doc.setFillColor(10, 26, 68);
    doc.rect(0, 0, pageWidth, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Christian Leadership Movement', margin, 20);

    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('Donation Receipt', margin, 30);

    doc.setTextColor(0, 0, 0);
    yPosition = 50;

    // Receipt details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Receipt Details', margin, yPosition);
    yPosition += 15;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    const receiptData = [
      ['Receipt Number', `REC-${donation.id.slice(0, 8).toUpperCase()}`],
      ['Date', formatDate(donation.createdAt, 'PPP')],
      ['Donor Name', donation.donorName],
      ['Donor Email', donation.donorEmail],
      ['Amount', formatCurrency(donation.amountCents, donation.currency)],
      ['Payment Method', donation.provider],
      ['Status', donation.status],
      ['Transaction ID', donation.providerPaymentId],
    ];

    receiptData.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, margin, yPosition);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(String(value), pageWidth - margin * 2 - 60);
      doc.text(lines, margin + 60, yPosition);
      yPosition += Math.max(lines.length * 5, 10);
    });

    // Thank you message
    yPosition += 10;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 15;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'italic');
    const thankYouText =
      'Thank you for your generous donation. Your support helps us train and empower Christian leaders who are transforming communities through biblical principles and authentic ministry.';
    const thankYouLines = doc.splitTextToSize(thankYouText, pageWidth - 2 * margin);
    doc.text(thankYouLines, margin, yPosition);

    // Footer
    yPosition = doc.internal.pageSize.getHeight() - 30;
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('This is an official receipt for tax purposes.', margin, yPosition);
    yPosition += 5;
    doc.text('Christian Leadership Movement', margin, yPosition);
    doc.text(
      'Email: kenstraining04@gmail.com',
      pageWidth - margin - 80,
      yPosition
    );

    // Generate blob
    const pdfBlob = doc.output('blob');
    const arrayBuffer = await pdfBlob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const filename = `DONATION_RECEIPT_${donation.id.slice(0, 8)}_${new Date().toISOString().split('T')[0].replace(/-/g, '')}.pdf`;

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.length.toString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating receipt:', error);
    return NextResponse.json(
      { error: 'Failed to generate receipt', details: error.message },
      { status: 500 }
    );
  }
}

