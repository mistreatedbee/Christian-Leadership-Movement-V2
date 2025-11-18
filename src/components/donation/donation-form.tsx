'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const donationSchema = z.object({
  donorName: z.string().min(2, 'Name must be at least 2 characters'),
  donorEmail: z.string().email('Invalid email address'),
  amount: z.number().min(1, 'Amount must be greater than 0'),
  message: z.string().optional(),
  anonymous: z.boolean().default(false),
});

type DonationFormData = z.infer<typeof donationSchema>;

export function DonationForm() {
  const [selectedProvider, setSelectedProvider] = useState<'STRIPE' | 'PAYFAST'>('STRIPE');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      anonymous: false,
    },
  });

  const amount = watch('amount');

  const onSubmit = async (data: DonationFormData) => {
    setLoading(true);
    try {
      const donationData = {
        donorName: data.donorName,
        donorEmail: data.donorEmail,
        amountCents: Math.round(data.amount * 100),
        currency: 'ZAR',
        provider: selectedProvider,
        metadata: {
          message: data.message,
          anonymous: data.anonymous,
        },
      };

      const response = await fetch('/api/donations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to create donation');
      }

      // Handle redirect to payment provider or show success
      if (result.paymentUrl) {
        window.location.href = result.paymentUrl;
      } else if (result.clientSecret) {
        // Handle Stripe payment intent
        // This would integrate with Stripe Elements
        alert('Stripe payment integration will be handled by Stripe Elements');
      } else if (result.checkoutUrl) {
        // Redirect to Stripe Checkout
        window.location.href = result.checkoutUrl;
      }
    } catch (error: any) {
      console.error('Donation error:', error);
      alert(error.message || 'There was an error processing your donation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Make a Donation</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="donorName" className="block text-sm font-medium mb-2">
              Your Name *
            </label>
            <Input
              id="donorName"
              {...register('donorName')}
              placeholder="John Doe"
              aria-invalid={!!errors.donorName}
            />
            {errors.donorName && (
              <p className="text-red-500 text-sm mt-1">{errors.donorName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="donorEmail" className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <Input
              id="donorEmail"
              type="email"
              {...register('donorEmail')}
              placeholder="john@example.com"
              aria-invalid={!!errors.donorEmail}
            />
            {errors.donorEmail && (
              <p className="text-red-500 text-sm mt-1">{errors.donorEmail.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium mb-2">
              Amount (ZAR) *
            </label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="1"
              {...register('amount', { valueAsNumber: true })}
              placeholder="100.00"
              aria-invalid={!!errors.amount}
            />
            {errors.amount && (
              <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
            )}
            {amount && (
              <p className="text-sm text-gray-600 mt-1">
                You are donating R {amount.toFixed(2)}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message (Optional)
            </label>
            <textarea
              id="message"
              {...register('message')}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-opacity-20"
              rows={3}
              placeholder="Your message of support..."
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="anonymous"
              {...register('anonymous')}
              className="h-4 w-4 rounded border-gray-300 text-accent-gold focus:ring-accent-gold"
            />
            <label htmlFor="anonymous" className="ml-2 text-sm text-gray-600">
              Make this donation anonymous
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Payment Method
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setSelectedProvider('STRIPE')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  selectedProvider === 'STRIPE'
                    ? 'border-accent-gold bg-accent-gold/10'
                    : 'border-gray-300'
                }`}
              >
                Credit/Debit Card
              </button>
              <button
                type="button"
                onClick={() => setSelectedProvider('PAYFAST')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  selectedProvider === 'PAYFAST'
                    ? 'border-accent-gold bg-accent-gold/10'
                    : 'border-gray-300'
                }`}
              >
                PayFast (South Africa)
              </button>
            </div>
          </div>

          <Button type="submit" variant="accent" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Processing...' : `Donate R ${amount ? amount.toFixed(2) : '0.00'}`}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

