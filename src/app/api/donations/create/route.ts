import { NextRequest, NextResponse } from 'next/server';
import { createStripeCheckoutSession, generatePayFastPaymentUrl } from '@/lib/payments';
import { insforge } from '@/lib/insforge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      donorName,
      donorEmail,
      amountCents,
      currency = 'ZAR',
      provider,
      metadata = {},
    } = body;

    // Create donation record
    const { data: donation, error: donationError } = await insforge.database
      .from('donations')
      .insert([
        {
          userId: userId || null,
          donorName,
          donorEmail,
          amountCents,
          currency,
          provider,
          providerPaymentId: 'pending', // Will be updated after payment
          status: 'PENDING',
          metadata: JSON.stringify(metadata),
        },
      ])
      .select()
      .single();

    if (donationError || !donation) {
      throw new Error('Failed to create donation record');
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const successUrl = `${baseUrl}/donate/success?donationId=${donation.id}`;
    const cancelUrl = `${baseUrl}/donate?canceled=true`;
    const notifyUrl = `${baseUrl}/api/webhooks/${provider.toLowerCase()}`;

    let paymentResult: any = {};

    if (provider === 'STRIPE') {
      // Create Stripe checkout session
      const checkout = await createStripeCheckoutSession({
        amountCents,
        currency,
        successUrl,
        cancelUrl,
        userId,
        metadata: {
          ...metadata,
          donationId: donation.id,
        },
      });

      // Update donation with payment intent ID
      await insforge.database
        .from('donations')
        .update({ providerPaymentId: checkout.sessionId })
        .eq('id', donation.id);

      paymentResult = {
        checkoutUrl: checkout.url,
        sessionId: checkout.sessionId,
      };
    } else if (provider === 'PAYFAST') {
      const merchantId = process.env.PAYFAST_MERCHANT_ID;
      const merchantKey = process.env.PAYFAST_MERCHANT_KEY;

      if (!merchantId || !merchantKey) {
        throw new Error('PayFast credentials not configured');
      }

      // Generate PayFast payment URL
      const paymentUrl = generatePayFastPaymentUrl({
        merchantId,
        merchantKey,
        amount: amountCents / 100,
        itemName: `CLM Donation - ${donorName}`,
        returnUrl: successUrl,
        cancelUrl: cancelUrl,
        notifyUrl: notifyUrl,
        emailAddress: donorEmail,
        customData: {
          donationId: donation.id,
          userId: userId || '',
        },
      });

      paymentResult = {
        paymentUrl,
      };
    } else {
      throw new Error(`Unsupported payment provider: ${provider}`);
    }

    return NextResponse.json({
      success: true,
      donationId: donation.id,
      ...paymentResult,
    });
  } catch (error: any) {
    console.error('Error creating donation:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create donation' },
      { status: 500 }
    );
  }
}

