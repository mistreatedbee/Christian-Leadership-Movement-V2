import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <h1 className="text-5xl font-display font-bold mb-8 text-primary-dark">
        About Christian Leadership Movement
      </h1>
      
      <div className="prose prose-lg max-w-none mb-12">
        <p className="text-xl text-gray-700 leading-relaxed">
          The Christian Leadership Movement (CLM) is dedicated to empowering leaders who are
          committed to transforming communities through biblical principles and authentic ministry.
          We provide comprehensive training, resources, and support for those called to leadership
          in ministry and beyond.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              To equip and empower Christian leaders with the knowledge, skills, and spiritual
              foundation needed to serve effectively in ministry and make a lasting impact in
              their communities.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              To see a generation of leaders who are committed to biblical excellence,
              authentic relationships, and transformative ministry that brings hope and
              healing to communities.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Our Values</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4 text-gray-600">
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Biblical Foundation:</strong> All our teachings and practices are
              grounded in Scripture.</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Authentic Community:</strong> We believe in the power of genuine
              relationships and mutual support.</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Excellence in Leadership:</strong> We strive for excellence in all
              aspects of leadership development.</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent-gold mr-2 font-bold">•</span>
              <span><strong>Transformative Ministry:</strong> We are committed to ministry that
              brings real change and hope.</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

