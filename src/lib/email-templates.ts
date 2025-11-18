interface EmailTemplateData {
  [key: string]: string | number | undefined;
}

export const emailTemplates = {
  verifyEmail: {
    subject: 'Verify your email — Christian Leadership Movement',
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .button { display: inline-block; padding: 12px 24px; background-color: #D4A66A; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Verify Your Email Address</h2>
            <p>Hi ${data.firstName || 'there'},</p>
            <p>Thank you for registering with Christian Leadership Movement. Please verify your email address by clicking the button below:</p>
            <a href="${data.verificationUrl}" class="button">Verify Email</a>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p><a href="${data.verificationUrl}">${data.verificationUrl}</a></p>
            <p>This link will expire in 24 hours.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },

  applicationReceived: {
    subject: (data: EmailTemplateData) => `Your application (${data.referenceNumber}) has been received`,
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .info-box { background-color: white; padding: 15px; border-left: 4px solid #D4A66A; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Application Received</h2>
            <p>Hello ${data.firstName || data.applicantFirstName || 'there'},</p>
            <p>We have received your ${data.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'} application.</p>
            <div class="info-box">
              <p><strong>Reference Number:</strong> ${data.referenceNumber}</p>
              <p><strong>Application Type:</strong> ${data.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'}</p>
              <p><strong>Submitted:</strong> ${new Date(data.submittedAt || Date.now()).toLocaleDateString('en-ZA')}</p>
            </div>
            <p>Our team will review your application and get back to you soon. You can track the status of your application by logging into your dashboard.</p>
            <p>If you have any questions, please don't hesitate to contact us at kenstraining04@gmail.com</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },

  applicationApproved: {
    subject: (data: EmailTemplateData) => `Application Approved — ${data.referenceNumber}`,
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .success-box { background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Congratulations!</h2>
            <p>Dear ${data.firstName || data.applicantFirstName || 'Applicant'},</p>
            <div class="success-box">
              <h3>Your Application Has Been Approved! ✓</h3>
              <p><strong>Reference Number:</strong> ${data.referenceNumber}</p>
            </div>
            <p>We are pleased to inform you that your ${data.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'} application has been approved.</p>
            ${data.adminNotes ? `<p><strong>Additional Notes:</strong> ${data.adminNotes}</p>` : ''}
            <p>Welcome to the Christian Leadership Movement community! You will receive further instructions regarding your next steps shortly.</p>
            <p>If you have any questions, please contact us at kenstraining04@gmail.com</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },

  applicationRejected: {
    subject: 'Application Update — Rejected',
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .info-box { background-color: white; padding: 15px; border-left: 4px solid #dc3545; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Application Update</h2>
            <p>Dear ${data.firstName || data.applicantFirstName || 'Applicant'},</p>
            <p>We regret to inform you that your ${data.applicationType === 'CLM_MEMBERSHIP' ? 'CLM Membership' : 'Bible School'} application has been rejected.</p>
            <div class="info-box">
              <p><strong>Reference Number:</strong> ${data.referenceNumber}</p>
              ${data.adminNotes ? `<p><strong>Reason:</strong> ${data.adminNotes}</p>` : ''}
            </div>
            <p>If you have questions about this decision or would like to discuss your application further, please contact us at kenstraining04@gmail.com</p>
            <p>Thank you for your interest in Christian Leadership Movement.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },

  donationReceipt: {
    subject: 'Donation Receipt — Thank you',
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .receipt-box { background-color: white; padding: 20px; border: 2px solid #D4A66A; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Thank You for Your Donation</h2>
            <p>Dear ${data.donorName || 'Valued Supporter'},</p>
            <p>Thank you for your generous donation to Christian Leadership Movement!</p>
            <div class="receipt-box">
              <h3>Donation Receipt</h3>
              <p><strong>Amount:</strong> ${data.amount}</p>
              <p><strong>Date:</strong> ${new Date(data.date || Date.now()).toLocaleDateString('en-ZA')}</p>
              <p><strong>Payment Method:</strong> ${data.provider}</p>
              ${data.receiptUrl ? `<p><a href="${data.receiptUrl}" style="color: #D4A66A;">Download Receipt PDF</a></p>` : ''}
            </div>
            <p>Your support helps us train and empower Christian leaders who are transforming communities through biblical principles.</p>
            <p>If you have any questions, please contact us at kenstraining04@gmail.com</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },

  sessionReminder: {
    subject: (data: EmailTemplateData) => `Reminder — ${data.sessionTitle} starts soon`,
    html: (data: EmailTemplateData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #0A1A44; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .session-box { background-color: white; padding: 20px; border-left: 4px solid #D4A66A; margin: 20px 0; }
          .button { display: inline-block; padding: 12px 24px; background-color: #D4A66A; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Christian Leadership Movement</h1>
          </div>
          <div class="content">
            <h2>Session Reminder</h2>
            <p>Hello ${data.firstName || 'there'},</p>
            <p>This is a reminder that your Bible School session is coming up!</p>
            <div class="session-box">
              <h3>${data.sessionTitle}</h3>
              <p><strong>Date & Time:</strong> ${data.sessionDate}</p>
              ${data.sessionDescription ? `<p>${data.sessionDescription}</p>` : ''}
              ${data.sessionLink ? `<a href="${data.sessionLink}" class="button">Join Session</a>` : ''}
              ${data.sessionLocation ? `<p><strong>Location:</strong> ${data.sessionLocation}</p>` : ''}
            </div>
            <p>We look forward to seeing you there!</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  },
};

export async function sendEmail(
  to: string,
  template: keyof typeof emailTemplates,
  data: EmailTemplateData
) {
  // This would integrate with SendGrid or your email service
  // For now, it's a placeholder that logs the email
  const templateData = emailTemplates[template];
  const subject = typeof templateData.subject === 'function'
    ? templateData.subject(data)
    : templateData.subject;
  // Generate HTML email content
  templateData.html(data);

  // TODO: Integrate with SendGrid
  // const sgMail = require('@sendgrid/mail');
  // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  // await sgMail.send({
  //   to,
  //   from: process.env.SENDGRID_FROM_EMAIL,
  //   subject,
  //   html,
  // });

  console.log('Email would be sent:', { to, subject });
  
  // For development, return success
  return { success: true, messageId: 'dev-' + Date.now() };
}

