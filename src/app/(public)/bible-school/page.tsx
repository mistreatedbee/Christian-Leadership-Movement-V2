import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function BibleSchoolPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <h1 className="text-5xl font-display font-bold mb-8 text-primary-dark">
        Bible School & Ordination Program
      </h1>
      
      <div className="prose prose-lg max-w-none mb-12">
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          Our Bible School program offers comprehensive training and ordination for those called
          to ministry leadership. Through structured courses, practical ministry experience, and
          mentorship, we prepare leaders for effective service.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Program Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-gray-600">
              <li>• Comprehensive biblical training</li>
              <li>• Leadership development</li>
              <li>• Practical ministry experience</li>
              <li>• Ordination pathway</li>
              <li>• Ongoing mentorship</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Program Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-gray-600">
              <li>• Structured curriculum</li>
              <li>• Experienced instructors</li>
              <li>• Flexible scheduling</li>
              <li>• Online and in-person options</li>
              <li>• Certification upon completion</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Application Process</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4 text-gray-600 list-decimal list-inside">
            <li>Complete the Bible School application form</li>
            <li>Submit required documents and references</li>
            <li>Pay the application fee (if applicable)</li>
            <li>Await review and approval</li>
            <li>Begin your training journey</li>
          </ol>
        </CardContent>
      </Card>

      <div className="text-center">
        <Link href="/dashboard/applications/submit?type=BIBLE_SCHOOL">
          <Button size="lg" variant="accent">
            Apply for Bible School
          </Button>
        </Link>
      </div>
    </div>
  );
}

