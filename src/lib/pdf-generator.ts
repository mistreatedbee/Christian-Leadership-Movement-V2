import jsPDF from 'jspdf';

interface ApplicationPDFData {
  referenceNumber: string;
  applicationType: 'CLM_MEMBERSHIP' | 'BIBLE_SCHOOL';
  submittedAt?: string;
  formData: any;
  attachments?: Array<{ fileName: string; fileUrl: string }>;
}

export function generateApplicationPDF(data: ApplicationPDFData): Blob {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Header with CLM branding
  doc.setFillColor(10, 26, 68); // Primary dark blue
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Christian Leadership Movement', margin, 20);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(
    data.applicationType === 'CLM_MEMBERSHIP' 
      ? 'CLM Membership Application' 
      : 'Bible School Application',
    margin,
    30
  );

  // Reset text color
  doc.setTextColor(0, 0, 0);
  yPosition = 50;

  // Reference Number
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`Reference Number: ${data.referenceNumber}`, margin, yPosition);
  yPosition += 10;

  // Submitted Date
  if (data.submittedAt) {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const submittedDate = new Date(data.submittedAt).toLocaleDateString('en-ZA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    doc.text(`Submitted: ${submittedDate}`, margin, yPosition);
    yPosition += 10;
  }

  yPosition += 5;
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 10;

  // Application Data
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Application Details', margin, yPosition);
  yPosition += 10;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');

  const formData = data.formData || {};

  // Helper function to add text with word wrap
  const addText = (label: string, value: any, required: boolean = false) => {
    if (value === null || value === undefined || value === '') {
      if (!required) return yPosition;
      value = 'N/A';
    }

    const labelText = `${label}:`;
    const valueText = String(value);
    
    doc.setFont('helvetica', 'bold');
    const labelLines = doc.splitTextToSize(labelText, contentWidth * 0.3);
    doc.text(labelLines, margin, yPosition);

    doc.setFont('helvetica', 'normal');
    const valueLines = doc.splitTextToSize(valueText, contentWidth * 0.6);
    doc.text(valueLines, margin + contentWidth * 0.35, yPosition);

    yPosition += Math.max(labelLines.length, valueLines.length) * 5;
    
    if (yPosition > doc.internal.pageSize.getHeight() - 30) {
      doc.addPage();
      yPosition = margin;
    }

    return yPosition;
  };

  // Personal Information Section
  if (data.applicationType === 'CLM_MEMBERSHIP') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Personal Information', margin, yPosition);
    yPosition += 8;

    yPosition = addText('First Name', formData.firstName, true);
    yPosition = addText('Middle Name', formData.middleName);
    yPosition = addText('Last Name', formData.lastName, true);
    yPosition = addText('Preferred Name', formData.preferredName);
    yPosition = addText('National ID', formData.nationalId, true);
    yPosition = addText('Date of Birth', formData.dateOfBirth, true);
    yPosition = addText('Gender', formData.gender, true);
    yPosition = addText('Email', formData.email, true);
    yPosition = addText('Phone', formData.phone, true);
    yPosition = addText('City', formData.city);
    yPosition = addText('Province', formData.province, true);
    yPosition = addText('Postal Code', formData.postalCode);
    yPosition = addText('Nationality', formData.nationality, true);

    yPosition += 5;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Ministry Involvement
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Ministry Involvement', margin, yPosition);
    yPosition += 8;

    yPosition = addText('Current Ministry', formData.currentMinistryName);
    yPosition = addText('Denomination', formData.denomination);
    yPosition = addText('Ministry Position', formData.ministryPosition);
    if (Array.isArray(formData.ministryType)) {
      yPosition = addText('Ministry Types', formData.ministryType.join(', '));
    }
    yPosition = addText('Years Part-Time', formData.yearsPartTime);
    yPosition = addText('Years Full-Time', formData.yearsFullTime);
    yPosition = addText('Primary Income Source', formData.primaryIncomeSource);

    yPosition += 5;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Qualifications & References
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Qualifications & References', margin, yPosition);
    yPosition += 8;

    yPosition = addText('High School', formData.highSchool);
    yPosition = addText('Highest Ministry Qualification', formData.highestMinistryQualification);
    yPosition = addText('Highest Other Qualification', formData.highestOtherQualification);
    yPosition += 3;
    yPosition = addText('Reference Name', `${formData.referenceName} ${formData.referenceSurname}`, true);
    yPosition = addText('Reference Contact', formData.referenceContact, true);
    yPosition = addText('Reference Email', formData.referenceEmail, true);
    yPosition = addText('Declaration Signed', formData.declarationSigned, true);
    yPosition = addText('Declaration Date', formData.declarationDate, true);
  } else {
    // Bible School Application
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Personal Information', margin, yPosition);
    yPosition += 8;

    yPosition = addText('Full Name', formData.fullName, true);
    yPosition = addText('ID Number', formData.idNumber, true);
    yPosition = addText('Gender', formData.gender, true);
    yPosition = addText('Marital Status', formData.maritalStatus, true);
    yPosition = addText('Contact Number', formData.contactNumber, true);
    yPosition = addText('Email', formData.email, true);
    yPosition = addText('Physical Address', formData.physicalAddress, true);
    yPosition = addText('Country', formData.country, true);

    yPosition += 5;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Spiritual Background
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Spiritual Background', margin, yPosition);
    yPosition += 8;

    yPosition = addText('Date Accepted Christ', formData.dateAcceptedChrist);
    yPosition = addText('Baptized', formData.baptized ? 'Yes' : 'No');
    if (formData.baptized && formData.baptizedDate) {
      yPosition = addText('Baptism Date', formData.baptizedDate);
    }
    yPosition = addText('Attends Local Church', formData.attendLocalChurch ? 'Yes' : 'No');
    if (formData.attendLocalChurch) {
      yPosition = addText('Church Name', formData.churchName);
      yPosition = addText('Denomination', formData.denomination);
      yPosition = addText('Pastor Name', formData.pastorName);
    }
    yPosition = addText('Serves in Ministry', formData.serveInMinistry ? 'Yes' : 'No');
    if (formData.serveInMinistry && formData.ministryDescription) {
      yPosition = addText('Ministry Description', formData.ministryDescription);
    }

    yPosition += 5;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Leadership & Vision
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Leadership & Vision', margin, yPosition);
    yPosition += 8;

    yPosition = addText('Why Join', formData.whyJoin);
    yPosition = addText('Calling Statement', formData.callingStatement);
    yPosition = addText('Leadership Ambitions', formData.leadershipAmbitions);

    yPosition += 5;
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // References & Payment
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('References & Payment', margin, yPosition);
    yPosition += 8;

    yPosition = addText('Referee Name', formData.refereeName, true);
    yPosition = addText('Referee Contact', formData.refereeContact, true);
    yPosition = addText('Relationship', formData.relationship, true);
    yPosition = addText('Registration Option', 
      formData.registrationOption === 'withACRP' ? 'With ACRP' : 'Without ACRP', true);
    yPosition = addText('Payment Received', formData.paymentReceived ? 'Yes' : 'No');
    yPosition = addText('Signature', formData.signature, true);
    yPosition = addText('Date', formData.date, true);
  }

  // Attachments
  if (data.attachments && data.attachments.length > 0) {
    yPosition += 5;
    if (yPosition > doc.internal.pageSize.getHeight() - 50) {
      doc.addPage();
      yPosition = margin;
    }

    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Attachments', margin, yPosition);
    yPosition += 8;

    doc.setFont('helvetica', 'normal');
    data.attachments.forEach((attachment) => {
      doc.text(`• ${attachment.fileName}`, margin + 5, yPosition);
      yPosition += 7;
      if (yPosition > doc.internal.pageSize.getHeight() - 20) {
        doc.addPage();
        yPosition = margin;
      }
    });
  }

  // Footer on each page
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - margin - 20,
      doc.internal.pageSize.getHeight() - 10
    );
    doc.text(
      'Christian Leadership Movement - Confidential',
      margin,
      doc.internal.pageSize.getHeight() - 10
    );
  }

  // Generate blob
  return doc.output('blob');
}

export function downloadPDF(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

