import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { insforge } from '@/lib/insforge';

function formatCurrency(cents: number, currency: string): string {
  const amount = cents / 100;
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: currency || 'ZAR',
  }).format(amount);
}

const PAYFAST_PASSPHRASE = process.env.PAYFAST_PASSPHRASE || '';

interface PayFastIPNData {
  m_payment_id?: string;
  pf_payment_id?: string;
  payment_status?: string;
  item_name?: string;
  amount_gross?: string;
  amount_fee?: string;
  amount_net?: string;
  custom_str1?: string;
  custom_str2?: string;
  custom_str3?: string;
  custom_str4?: string;
  custom_str5?: string;
  custom_int1?: string;
  custom_int2?: string;
  custom_int3?: string;
  custom_int4?: string;
  custom_int5?: string;
  name_first?: string;
  name_last?: string;
  email_address?: string;
  [key: string]: string | undefined;
}

export async function POST(request: NextRequest) {
  try {
    // Parse form data (PayFast sends data as form-urlencoded)
    const formData = await request.formData();
    const data: PayFastIPNData = {};

    // Convert FormData to object
    for (const [key, value] of formData.entries()) {
      data[key] = value.toString();
    }

    // Verify the signature
    const signature = request.headers.get('x-payfast-signature');
    const isValidSignature = verifyPayFastSignature(data, signature || '');

    if (!isValidSignature) {
      console.error('Invalid PayFast signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Process the IPN
    const paymentStatus = data.payment_status;

    if (paymentStatus === 'COMPLETE') {
      await handlePayFastPaymentComplete(data);
    } else if (paymentStatus === 'FAILED') {
      await handlePayFastPaymentFailed(data);
    } else if (paymentStatus === 'CANCELLED') {
      await handlePayFastPaymentCancelled(data);
    }

    // PayFast expects a specific response format
    return new NextResponse('OK', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  } catch (error: any) {
    console.error('PayFast webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed', details: error.message },
      { status: 500 }
    );
  }
}

function verifyPayFastSignature(data: PayFastIPNData, signature: string): boolean {
  try {
    // PayFast signature verification
    // Create parameter string excluding signature and empty values
    const paramString = Object.keys(data)
      .filter(
        (key) =>
          key !== 'signature' &&
          data[key] !== null &&
          data[key] !== undefined &&
          data[key] !== ''
      )
      .sort()
      .map((key) => `${key}=${encodeURIComponent(data[key] || '').replace(/%20/g, '+')}`)
      .join('&');

    // Add passphrase if configured
    const paramStringWithPassphrase = paramString + (PAYFAST_PASSPHRASE ? `&passphrase=${PAYFAST_PASSPHRASE}` : '');

    // Create MD5 hash
    const calculatedSignature = crypto
      .createHash('md5')
      .update(paramStringWithPassphrase)
      .digest('hex');

    return calculatedSignature.toLowerCase() === signature.toLowerCase();
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}

async function handlePayFastPaymentComplete(data: PayFastIPNData) {
  const paymentId = data.m_payment_id || data.pf_payment_id;

  if (!paymentId) {
    console.error('No payment ID in PayFast IPN');
    return;
  }

  // Find donation by payment ID
  const { data: donations, error } = await insforge.database
    .from('donations')
    .select('*')
    .eq('providerPaymentId', paymentId)
    .eq('provider', 'PAYFAST');

  if (error || !donations || donations.length === 0) {
    console.error('Donation not found for PayFast payment:', paymentId);
    return;
  }

  const donation = donations[0];

  // Update donation status
  await insforge.database
    .from('donations')
    .update({
      status: 'SUCCEEDED',
      receiptUrl: await generateReceiptUrl(donation.id),
    })
    .eq('id', donation.id);

  // Create notification
  if (donation.userId) {
    await insforge.database.from('notifications').insert([
      {
        userId: donation.userId,
        type: 'DONATION_SUCCESS',
        title: 'Donation Successful',
        message: `Your donation of ${formatCurrency(donation.amountCents, donation.currency)} was successful.`,
        data: JSON.stringify({ donationId: donation.id }),
        isRead: false,
      },
    ]);
  }

  // Send receipt email
  if (donation.donorEmail) {
    // TODO: Send email receipt
    console.log('Sending receipt email to:', donation.donorEmail);
  }
}

async function handlePayFastPaymentFailed(data: PayFastIPNData) {
  const paymentId = data.m_payment_id || data.pf_payment_id;

  if (paymentId) {
    const { data: donations } = await insforge.database
      .from('donations')
      .select('*')
      .eq('providerPaymentId', paymentId)
      .eq('provider', 'PAYFAST');

    if (donations && donations.length > 0) {
      await insforge.database
        .from('donations')
        .update({ status: 'FAILED' })
        .eq('id', donations[0].id);
    }
  }
}

async function handlePayFastPaymentCancelled(data: PayFastIPNData) {
  const paymentId = data.m_payment_id || data.pf_payment_id;

  if (paymentId) {
    const { data: donations } = await insforge.database
      .from('donations')
      .select('*')
      .eq('providerPaymentId', paymentId)
      .eq('provider', 'PAYFAST');

    if (donations && donations.length > 0) {
      await insforge.database
        .from('donations')
        .update({ status: 'FAILED' })
        .eq('id', donations[0].id);
    }
  }
}

async function generateReceiptUrl(donationId: string): Promise<string> {
  // Generate receipt PDF and return URL
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return `${baseUrl}/api/receipts/${donationId}`;
}

