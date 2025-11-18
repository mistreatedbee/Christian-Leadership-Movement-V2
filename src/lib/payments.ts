/**
 * Payment processing utilities for Stripe and PayFast
 */

import Stripe from 'stripe';
import crypto from 'crypto';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20.acacia',
});

interface CreatePaymentIntentParams {
  amountCents: number;
  currency: string;
  userId?: string;
  metadata?: Record<string, string>;
}

export async function createStripePaymentIntent({
  amountCents,
  currency,
  userId,
  metadata = {},
}: CreatePaymentIntentParams) {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountCents,
      currency: currency.toLowerCase(),
      metadata: {
        ...metadata,
        userId: userId || '',
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return {
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    };
  } catch (error: any) {
    console.error('Error creating Stripe payment intent:', error);
    throw new Error(`Failed to create payment intent: ${error.message}`);
  }
}

export async function createStripeCheckoutSession({
  amountCents,
  currency,
  successUrl,
  cancelUrl,
  userId,
  metadata = {},
}: CreatePaymentIntentParams & {
  successUrl: string;
  cancelUrl: string;
}) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: 'CLM Donation',
              description: 'Donation to Christian Leadership Movement',
            },
            unit_amount: amountCents,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        ...metadata,
        userId: userId || '',
      },
    });

    return {
      sessionId: session.id,
      url: session.url,
    };
  } catch (error: any) {
    console.error('Error creating Stripe checkout session:', error);
    throw new Error(`Failed to create checkout session: ${error.message}`);
  }
}

interface PayFastPaymentParams {
  merchantId: string;
  merchantKey: string;
  amount: number;
  itemName: string;
  returnUrl: string;
  cancelUrl: string;
  notifyUrl: string;
  emailAddress: string;
  customData?: Record<string, string>;
}

export function generatePayFastPaymentUrl({
  merchantId,
  merchantKey,
  amount,
  itemName,
  returnUrl,
  cancelUrl,
  notifyUrl,
  emailAddress,
  customData = {},
}: PayFastPaymentParams): string {
  const passphrase = process.env.PAYFAST_PASSPHRASE || '';
  const sandbox = process.env.PAYFAST_SANDBOX === 'true';
  const baseUrl = sandbox
    ? 'https://sandbox.payfast.co.za/eng/process'
    : 'https://www.payfast.co.za/eng/process';

  const data: Record<string, string> = {
    merchant_id: merchantId,
    merchant_key: merchantKey,
    return_url: returnUrl,
    cancel_url: cancelUrl,
    notify_url: notifyUrl,
    name_first: customData.firstName || '',
    name_last: customData.lastName || '',
    email_address: emailAddress,
    cell_number: customData.phone || '',
    amount: amount.toFixed(2),
    item_name: itemName,
    ...customData,
  };

  // Remove empty values
  Object.keys(data).forEach((key) => {
    if (data[key] === '') {
      delete data[key];
    }
  });

  // Create parameter string
  const paramString = Object.keys(data)
    .sort()
    .map((key) => `${key}=${encodeURIComponent(data[key])}`)
    .join('&');

  // Add passphrase if configured
  const paramStringWithPassphrase = passphrase
    ? `${paramString}&passphrase=${encodeURIComponent(passphrase)}`
    : paramString;

  // Create signature
  const signature = crypto.createHash('md5').update(paramStringWithPassphrase).digest('hex');

  // Build final URL
  const urlParams = new URLSearchParams({ ...data, signature });
  return `${baseUrl}?${urlParams.toString()}`;
}

export function verifyPayFastSignature(data: Record<string, string>, signature: string): boolean {
  const passphrase = process.env.PAYFAST_PASSPHRASE || '';

  // Create parameter string excluding signature and empty values
  const paramString = Object.keys(data)
    .filter((key) => key !== 'signature' && data[key] !== null && data[key] !== undefined && data[key] !== '')
    .sort()
    .map((key) => `${key}=${encodeURIComponent(data[key]).replace(/%20/g, '+')}`)
    .join('&');

  // Add passphrase if configured
  const paramStringWithPassphrase = passphrase
    ? `${paramString}&passphrase=${encodeURIComponent(passphrase)}`
    : paramString;

  // Create MD5 hash
  const calculatedSignature = crypto.createHash('md5').update(paramStringWithPassphrase).digest('hex');

  return calculatedSignature.toLowerCase() === signature.toLowerCase();
}

