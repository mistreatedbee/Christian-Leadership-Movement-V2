'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { authService } from '@/lib/auth';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError(null);

    try {
      await authService.login(data.email, data.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(
        err?.message || 'Failed to login. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-clm-dark px-4 py-8 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-95"></div>

      {/* Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg width='60' height='60' xmlns='http://www.w3.org/2000/svg'><circle cx='30' cy='30' r='2' fill='%23ffffff22'/></svg>")`,
        }}
      ></div>

      {/* Floating Gold Accents */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-clm-gold-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-36 h-36 bg-clm-gold-500/10 rounded-glass rotate-45 blur-2xl animate-pulse-slow"></div>

      <div className="relative w-full max-w-md z-10">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-white/80 rounded-2xl shadow-card mx-auto mb-6 flex items-center justify-center hover:scale-105 transition">
            <span className="text-clm-primary text-3xl font-bold font-display">
              CLM
            </span>
          </div>

          <h1 className="text-4xl font-display font-bold text-white mb-2 animate-fade-in">
            Christian Leadership Movement
          </h1>
          <p className="text-clm-light/80 text-lg">South Africa</p>
        </div>

        {/* Login Card */}
        <Card className="bg-white/95 backdrop-blur-md border border-white/30 shadow-card rounded-2xl overflow-hidden animate-slide-up">
          <div className="bg-clm-gold-500 h-2 w-full"></div>

          <CardHeader className="text-center pt-8 pb-6">
            <CardTitle className="text-3xl font-display font-bold text-clm-primary">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-600">
              Sign in to your CLM account
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg text-sm flex items-center shadow-sm">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-clm-primary mb-1"
                >
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-white shadow-sm focus:border-clm-gold-500 focus:ring-4 focus:ring-clm-gold-500/30 transition"
                />
                {errors.email && (
                  <p className="text-red-600 text-xs mt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-clm-primary mb-1"
                >
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  {...register('password')}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-white shadow-sm focus:border-clm-gold-500 focus:ring-4 focus:ring-clm-gold-500/30 transition"
                />
                {errors.password && (
                  <p className="text-red-600 text-xs mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Forgot */}
              <div className="flex justify-end">
                <Link
                  href="/auth/forgot"
                  className="text-sm font-semibold text-clm-gold-500 hover:text-clm-primary transition"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-gold-gradient text-clm-primary font-bold py-3.5 rounded-lg shadow-card hover:shadow-hover transform hover:scale-[1.01] transition disabled:opacity-50 disabled:scale-100"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-clm-primary border-t-transparent rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  'Sign In'
                )}
              </Button>

              {/* Register */}
              <div className="text-center pt-6 border-t border-gray-200">
                <p className="text-gray-600">
                  Don't have an account?{' '}
                  <Link
                    href="/auth/register"
                    className="font-bold text-clm-primary hover:text-clm-gold-500 transition"
                  >
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-10">
          <p className="text-white/80 text-sm">
            © {new Date().getFullYear()} Christian Leadership Movement. All
            rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
