import Header from './Header';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import ParticleBackground from './ParticleBackground';
import type { ReactNode } from 'react';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0D1F2D] text-white overflow-x-hidden">
      <ParticleBackground />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
