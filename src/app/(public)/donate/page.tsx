import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DonationForm } from '@/components/donation/donation-form';

export default function DonatePage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-5xl font-display font-bold mb-8 text-primary-dark text-center">
        Support Our Mission
      </h1>
      
      <div className="prose prose-lg max-w-none mb-12 text-center">
        <p className="text-xl text-gray-700 leading-relaxed">
          Your generous support helps us train and empower Christian leaders who are
          transforming communities through biblical principles and authentic ministry.
        </p>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Ways to Give</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4 text-gray-600">
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>One-time Donation:</strong> Make a single contribution to support our mission.</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Monthly Giving:</strong> Set up recurring monthly donations for ongoing support.</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Bank Transfer:</strong> Contact us for bank account details for direct transfers.</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <DonationForm />
    </div>
  );
}

