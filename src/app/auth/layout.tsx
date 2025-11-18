"use client";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-clm-blue-900 via-clm-blue-800 to-black text-white">

      {/* Gold Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,165,39,0.25),transparent_70%)] pointer-events-none"></div>

      {/* Floating shapes */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-gold/10 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-clm-blue-500/20 blur-2xl rounded-full animate-float"></div>

      {/* Centered content */}
      <div className="relative z-10 w-full max-w-2xl px-4">
        {children}
      </div>
    </div>
  );
}
