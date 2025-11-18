import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white/10 backdrop-blur-xl border-t border-white/20 shadow-inner py-16 px-4 mt-20 text-white transition-all duration-300">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4 bg-gradient-to-r from-clm-gold-500 to-clm-gold-300 bg-clip-text text-transparent">
              Christian Leadership Movement
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Empowering leaders to transform communities through biblical principles
              and authentic ministry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/about" className="hover:text-clm-gold-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/bible-school" className="hover:text-clm-gold-500 transition-colors">
                  Bible School
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-clm-gold-500 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-clm-gold-500 transition-colors">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Applications */}
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Applications</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link
                  href="/dashboard/applications/submit?type=CLM_MEMBERSHIP"
                  className="hover:text-clm-gold-500 transition-colors"
                >
                  CLM Membership
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/applications/submit?type=BIBLE_SCHOOL"
                  className="hover:text-clm-gold-500 transition-colors"
                >
                  Bible School Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a
                  href="mailto:kenstraining04@gmail.com"
                  className="hover:text-clm-gold-500 transition-colors"
                >
                  kenstraining04@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/20 mt-10 pt-8 text-center text-sm text-white/50">
          <p>© {new Date().getFullYear()} Christian Leadership Movement. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
