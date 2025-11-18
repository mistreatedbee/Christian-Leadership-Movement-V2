import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { insforge } from '@/lib/insforge';

function formatCurrency(cents: number, currency: string): string {
  const amount = cents / 100;
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: currency || 'ZAR',
  }).format(amount);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-02-24.acacia',
});

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('STRIPE_WEBHOOK_SECRET is not set');
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  try {
    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;

      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;

      case 'charge.succeeded':
        await handleChargeSucceeded(event.data.object as Stripe.Charge);
        break;

      case 'invoice.payment_succeeded':
        await handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice);
        break;

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Error processing webhook:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed', details: error.message },
      { status: 500 }
    );
  }
}

async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  // Find donation by provider payment ID
  const { data: donationsResult, error } = await insforge.database
    .from('donations')
    .select('*')
    .eq('providerPaymentId', paymentIntent.id)
    .eq('provider', 'STRIPE');

  if (error) {
    console.error('Error finding donation:', error);
    return;
  }

  // Handle InsForge SDK response format - can be array or object with data property
  let donations: unknown[] = [];
  if (Array.isArray(donationsResult)) {
    donations = donationsResult;
  } else if (donationsResult && typeof donationsResult === 'object' && donationsResult !== null) {
    const result = donationsResult as { data?: unknown[] };
    if (result.data && Array.isArray(result.data)) {
      donations = result.data;
    }
  }

  if (!donations || donations.length === 0) {
    console.error('Donation not found for payment intent:', paymentIntent.id);
    return;
  }

  const donation = donations[0] as Record<string, unknown>;
  const donationId = donation.id as string;
  const donationUserId = donation.userId as string | undefined;
  const donationAmountCents = donation.amountCents as number;
  const donationCurrency = (donation.currency as string) || 'ZAR';
  const donationDonorEmail = donation.donorEmail as string | undefined;

  // Update donation status
  await insforge.database
    .from('donations')
    .update({
      status: 'SUCCEEDED',
      receiptUrl: paymentIntent.receipt_email
        ? await generateReceiptUrl(donationId)
        : null,
    })
    .eq('id', donationId);

  // Create notification for user if exists
  if (donationUserId) {
    await insforge.database.from('notifications').insert([
      {
        userId: donationUserId,
        type: 'DONATION_SUCCESS',
        title: 'Donation Successful',
        message: `Your donation of ${formatCurrency(donationAmountCents, donationCurrency)} was successful.`,
        data: JSON.stringify({ donationId }),
        isRead: false,
      },
    ]);
  }

  // Send receipt email if email provided
  if (paymentIntent.receipt_email || donationDonorEmail) {
    // TODO: Send email receipt
    console.log('Sending receipt email to:', paymentIntent.receipt_email || donationDonorEmail);
  }
}

async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  const { data: donationsResult } = await insforge.database
    .from('donations')
    .select('*')
    .eq('providerPaymentId', paymentIntent.id)
    .eq('provider', 'STRIPE');

  // Handle InsForge SDK response format - can be array or object with data property
  let donations: unknown[] = [];
  if (Array.isArray(donationsResult)) {
    donations = donationsResult;
  } else if (donationsResult && typeof donationsResult === 'object' && donationsResult !== null) {
    const result = donationsResult as { data?: unknown[] };
    if (result.data && Array.isArray(result.data)) {
      donations = result.data;
    }
  }

  if (donations && donations.length > 0) {
    const donation = donations[0] as { id: string };
    await insforge.database
      .from('donations')
      .update({ status: 'FAILED' })
      .eq('id', donation.id);
  }
}

async function handleChargeSucceeded(_charge: Stripe.Charge) {
  // Handle charge succeeded (for one-time payments)
  // Similar to payment_intent.succeeded
}

async function handleInvoicePaymentSucceeded(_invoice: Stripe.Invoice) {
  // Handle recurring subscription payments
  // const subscriptionId = _invoice.subscription as string;
  
  // Find donation by subscription ID in metadata
  // Update donation status and send receipt
}

async function handleInvoicePaymentFailed(_invoice: Stripe.Invoice) {
  // Handle failed recurring payments
}

async function generateReceiptUrl(donationId: string): Promise<string> {
  // Generate receipt PDF and return URL
  // This would call your receipt PDF generation service
  // For now, return a placeholder
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return `${baseUrl}/api/receipts/${donationId}`;
}

