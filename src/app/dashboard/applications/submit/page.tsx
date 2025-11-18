'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CLMMembershipForm } from '@/components/applications/clm-membership-form';
import { BibleSchoolForm } from '@/components/applications/bible-school-form';

export default function SubmitApplicationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get('type');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!type || (type !== 'CLM_MEMBERSHIP' && type !== 'BIBLE_SCHOOL')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Application Type</h1>
          <p className="text-gray-600 mb-6">Please select a valid application type.</p>
          <button
            onClick={() => router.push('/dashboard/applications')}
            className="px-4 py-2 bg-primary-dark text-white rounded-lg hover:bg-navy-deep"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {type === 'CLM_MEMBERSHIP' ? (
        <CLMMembershipForm />
      ) : (
        <BibleSchoolForm />
      )}
    </div>
  );
}

