import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-clm-blue-900 via-clm-blue-800 to-clm-blue-700 text-white">
      
      {/* Soft gold glow overlay */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(212,165,39,0.18),transparent_70%)] opacity-40"></div>

      {/* Navbar */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* Main Content */}
      <main
        className="
          relative z-10 
          flex-grow 
          w-full 
          max-w-6xl 
          mx-auto 
          px-6 
          py-12
          animate-fade-in
        "
      >
        <div className="backdrop-blur-sm bg-white/5 rounded-3xl shadow-glass p-8 border border-white/10">
          {children}
        </div>
      </main>

      {/* Footer */}
      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
}
