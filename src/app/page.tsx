import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Modern Hero Section */}
      <section className="relative bg-gradient-hero text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-display font-bold mb-6 animate-fade-in">
            Christian Leadership <span className="text-gold-500">Movement</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Empowering leaders to transform communities through biblical principles
            and authentic ministry
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/dashboard/applications/submit?type=CLM_MEMBERSHIP">
              <button className="btn-modern bg-gradient-gold text-primary-600 shadow-gold hover:shadow-lg">
                Apply for Membership
              </button>
            </Link>
            <Link href="/bible-school">
              <button className="btn-modern bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20">
                Learn About Bible School
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Modern Features Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold text-primary-600 mb-4">
              Transform Your Leadership Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join a movement dedicated to developing Christ-centered leaders who make an eternal impact
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Membership Card */}
            <div className="modern-card group p-8">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl font-bold">M</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-600 mb-4">Membership</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Join a vibrant community of leaders committed to biblical excellence and transformative ministry impact.
              </p>
              <Link href="/about" className="inline-flex items-center text-gold-500 font-semibold hover:text-gold-600 transition-colors">
                Discover Membership 
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

            {/* Bible School Card */}
            <div className="modern-card group p-8">
              <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-primary-600 text-2xl font-bold">B</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-600 mb-4">Bible School</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive theological training and ordination for those called to ministry leadership and service.
              </p>
              <Link href="/bible-school" className="inline-flex items-center text-gold-500 font-semibold hover:text-gold-600 transition-colors">
                Explore Programs
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

            {/* Community Card */}
            <div className="modern-card group p-8">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl font-bold">C</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-600 mb-4">Community</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Connect, grow, and serve alongside like-minded leaders through events, workshops, and gatherings.
              </p>
              <Link href="/events" className="inline-flex items-center text-gold-500 font-semibold hover:text-gold-600 transition-colors">
                Join Events
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Dedicated Members' },
              { number: '50+', label: 'Partner Churches' },
              { number: '100+', label: 'Graduates' },
              { number: '10+', label: 'Years of Impact' }
            ].map((stat, index) => (
              <div key={index} className="animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="text-4xl lg:text-5xl font-bold text-gold-500 mb-2">{stat.number}</div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="modern-card p-12 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
            <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
              Ready to Answer the Call?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Your journey toward impactful Christian leadership starts here. Join us in making a difference.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/dashboard/applications/submit?type=CLM_MEMBERSHIP">
                <button className="btn-modern bg-gold-500 text-primary-600 hover:bg-gold-400 px-8 py-4 text-lg">
                  Begin Membership Application
                </button>
              </Link>
              <Link href="/dashboard/applications/submit?type=BIBLE_SCHOOL">
                <button className="btn-modern bg-white/10 text-white border border-white/30 hover:bg-white/20 px-8 py-4 text-lg">
                  Start Bible School Journey
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}