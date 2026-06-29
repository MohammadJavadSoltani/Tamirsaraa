import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = [
      'rgba(42, 157, 143, 0.3)',
      'rgba(231, 111, 81, 0.2)',
      'rgba(233, 196, 106, 0.2)',
      'rgba(244, 162, 97, 0.2)',
    ];

    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 8 + 2,
      delay: Math.random() * 20,
      duration: Math.random() * 20 + 15,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            animationDelay: `-${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-coral-500/10 rounded-full blur-[80px] animate-float-delayed" />
      <div className="absolute top-2/3 right-1/3 w-64 h-64 bg-yellow-500/10 rounded-full blur-[60px] animate-float" />
    </div>
  );
}
