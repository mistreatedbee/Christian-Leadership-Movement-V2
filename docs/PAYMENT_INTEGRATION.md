# Payment Integration Guide

## Overview

The CLM Platform integrates with both **Stripe** and **PayFast** for payment processing. This document explains how to set up and configure payment providers.

## Stripe Integration

### Setup

1. **Install Stripe SDK** (already in package.json):
   ```bash
   npm install stripe
   ```

2. **Get Stripe Keys**:
   - Create a Stripe account at https://stripe.com
   - Get your API keys from the Stripe Dashboard
   - Add to `.env.local`:
     ```
     STRIPE_SECRET_KEY=sk_test_...
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
     STRIPE_WEBHOOK_SECRET=whsec_...
     ```

3. **Configure Webhook**:
   - In Stripe Dashboard, go to Developers > Webhooks
   - Add endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Select events:
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`
     - `charge.succeeded`
     - `invoice.payment_succeeded`
     - `invoice.payment_failed`
   - Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

### How It Works

1. User submits donation form
2. `/api/donations/create` creates donation record and Stripe checkout session
3. User redirected to Stripe Checkout
4. After payment, Stripe sends webhook to `/api/webhooks/stripe`
5. Webhook updates donation status and sends receipt

### Testing

Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

## PayFast Integration

### Setup

1. **Get PayFast Credentials**:
   - Create account at https://www.payfast.co.za
   - Get Merchant ID and Merchant Key from Dashboard
   - Add to `.env.local`:
     ```
     PAYFAST_MERCHANT_ID=your_merchant_id
     PAYFAST_MERCHANT_KEY=your_merchant_key
     PAYFAST_PASSPHRASE=your_passphrase
     PAYFAST_SANDBOX=true  # Set to false for production
     ```

2. **Configure IPN**:
   - In PayFast Dashboard, go to Settings > Integration Settings
   - Set Notify URL: `https://your-domain.com/api/webhooks/payfast`
   - Set Return URL: `https://your-domain.com/donate/success`
   - Set Cancel URL: `https://your-domain.com/donate?canceled=true`

### How It Works

1. User submits donation form
2. `/api/donations/create` creates donation record and PayFast payment URL
3. User redirected to PayFast payment page
4. After payment, PayFast sends IPN to `/api/webhooks/payfast`
5. Webhook verifies signature and updates donation status

### Testing

Use PayFast sandbox:
- Set `PAYFAST_SANDBOX=true` in environment variables
- Test with sandbox credentials from PayFast dashboard

## Payment Flow

### Donation Creation

```typescript
POST /api/donations/create
{
  "donorName": "John Doe",
  "donorEmail": "john@example.com",
  "amountCents": 5000,
  "currency": "ZAR",
  "provider": "STRIPE" | "PAYFAST",
  "metadata": {
    "message": "Supporting CLM",
    "anonymous": false
  }
}
```

### Webhook Handling

Both Stripe and PayFast webhooks:
1. Verify signature/authentication
2. Find donation by payment ID
3. Update donation status
4. Generate receipt (if successful)
5. Send notification email
6. Create in-app notification

## Receipt Generation

Receipts are automatically generated when payment succeeds:
- PDF receipts available at `/api/receipts/[donationId]`
- Include donation details, receipt number, and tax information
- Branded with CLM colors and logo

## Security

### Stripe Webhook Security
- Verifies webhook signature using `stripe.webhooks.constructEvent()`
- Uses `STRIPE_WEBHOOK_SECRET` from environment

### PayFast IPN Security
- Verifies MD5 signature
- Uses `PAYFAST_PASSPHRASE` for signature generation
- Validates all required fields

## Environment Variables

```bash
# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayFast
PAYFAST_MERCHANT_ID=your_merchant_id
PAYFAST_MERCHANT_KEY=your_merchant_key
PAYFAST_PASSPHRASE=your_passphrase
PAYFAST_SANDBOX=true

# App URLs (for webhooks and redirects)
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Error Handling

Both payment providers handle errors gracefully:
- Payment failures update donation status to `FAILED`
- Webhook errors are logged for debugging
- Users receive appropriate error messages
- Admin dashboard shows payment status

## Production Checklist

- [ ] Set `PAYFAST_SANDBOX=false` for production
- [ ] Use production Stripe keys (not test keys)
- [ ] Configure production webhook URLs
- [ ] Test webhook endpoints
- [ ] Set up email notifications for receipts
- [ ] Configure proper HTTPS (required for webhooks)
- [ ] Monitor webhook logs for errors
- [ ] Set up alerts for failed payments

## Troubleshooting

### Stripe Webhook Not Receiving Events
- Check webhook endpoint URL is correct
- Verify webhook secret is set correctly
- Check Stripe Dashboard webhook logs
- Ensure HTTPS is enabled

### PayFast IPN Not Working
- Verify IPN URL is accessible publicly
- Check signature verification is working
- Verify passphrase matches PayFast dashboard
- Check PayFast dashboard for IPN logs

### Payment Status Not Updating
- Check webhook logs in server
- Verify database connection
- Check donation record exists
- Verify payment ID matching logic

