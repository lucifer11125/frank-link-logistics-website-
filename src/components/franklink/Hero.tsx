'use client';

import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false });
const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

function AnimatedCounter({ target, label }: { target: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const numericTarget = parseInt(target);

  const animate = useCallback(() => {
    if (!ref.current || !numericTarget) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * numericTarget);
      ref.current.textContent = current + (target.includes('+') ? '+' : '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [numericTarget, target]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) animate(); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <div className="glass rounded-2xl p-5 group hover:glow-gold-sm transition-all duration-500">
      <span ref={ref} className="font-display text-3xl font-bold text-gold block leading-none">
        0{target.includes('+') ? '+' : ''}
      </span>
      <span className="text-text-muted text-xs uppercase tracking-wider mt-2 block">
        {label}
      </span>
    </div>
  );
}

/* ── Animated cargo ship SVG ── */
function CargoShipAnimation() {
  return (
    <div className="absolute bottom-8 left-0 right-0 z-20 pointer-events-none overflow-hidden">
      <motion.div
        animate={{ x: ['-100%', '110vw'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="flex items-end"
      >
        <svg width="280" height="100" viewBox="0 0 280 100" fill="none" className="opacity-20">
          {/* Hull */}
          <path d="M30 60 L50 80 L230 80 L250 60 Z" fill="#d4a24e" />
          {/* Deck */}
          <rect x="60" y="45" width="160" height="15" rx="2" fill="#b8862d" />
          {/* Bridge */}
          <rect x="160" y="25" width="40" height="20" rx="2" fill="#d4a24e" />
          <rect x="165" y="30" width="10" height="8" rx="1" fill="#0a1628" opacity="0.5" />
          <rect x="180" y="30" width="10" height="8" rx="1" fill="#0a1628" opacity="0.5" />
          {/* Containers on deck */}
          <rect x="70" y="32" width="25" height="13" rx="1" fill="#c0392b" />
          <rect x="98" y="32" width="25" height="13" rx="1" fill="#2980b9" />
          <rect x="126" y="32" width="25" height="13" rx="1" fill="#27ae60" />
          {/* Smokestack */}
          <rect x="195" y="15" width="6" height="10" fill="#888" />
          {/* Smoke */}
          <circle cx="198" cy="10" r="4" fill="#fff" opacity="0.15">
            <animate attributeName="cy" values="10;0" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.15;0" dur="3s" repeatCount="indefinite" />
            <animate attributeName="r" values="4;8" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="196" cy="5" r="3" fill="#fff" opacity="0.1">
            <animate attributeName="cy" values="5;-5" dur="3s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.1;0" dur="3s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="r" values="3;6" dur="3s" begin="1s" repeatCount="indefinite" />
          </circle>
          {/* Water line */}
          <path d="M0 82 Q35 75 70 82 Q105 89 140 82 Q175 75 210 82 Q245 89 280 82" stroke="#d4a24e" strokeWidth="1" fill="none" opacity="0.3">
            <animate attributeName="d" values="M0 82 Q35 75 70 82 Q105 89 140 82 Q175 75 210 82 Q245 89 280 82;M0 82 Q35 89 70 82 Q105 75 140 82 Q175 89 210 82 Q245 75 280 82;M0 82 Q35 75 70 82 Q105 89 140 82 Q175 75 210 82 Q245 89 280 82" dur="4s" repeatCount="indefinite" />
          </path>
        </svg>
      </motion.div>
    </div>
  );
}

/* ── Airplane animation ── */
function AirplaneAnimation() {
  return (
    <div className="absolute top-32 left-0 right-0 z-20 pointer-events-none overflow-hidden">
      <motion.div
        animate={{ x: ['-15%', '115vw'], y: [10, -20] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 5 }}
        className="absolute"
      >
        <svg width="60" height="20" viewBox="0 0 60 20" fill="none" className="opacity-15">
          <path d="M0 10 L15 10 L20 4 L25 4 L22 10 L55 10 L58 8 L60 10 L58 12 L55 12 L22 12 L25 18 L20 18 L15 12 L0 12 Z" fill="#d4a24e" />
        </svg>
        {/* Contrail */}
        <div className="absolute -left-20 top-2 w-20 h-px bg-gradient-to-r from-transparent to-gold/20" />
        <div className="absolute -left-20 top-5 w-16 h-px bg-gradient-to-r from-transparent to-gold/10" />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 30;
      const y = (clientY / innerHeight - 0.5) * 30;
      const bg = heroRef.current.querySelector('.hero-bg-glow') as HTMLElement;
      const bg2 = heroRef.current.querySelector('.hero-bg-glow-2') as HTMLElement;
      if (bg) bg.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
      if (bg2) bg2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── FULL-SCREEN 3D GLOBE BACKGROUND ── */}
      <div className="absolute inset-0 z-0">
        <Globe3D />
      </div>

      {/* ── Dark overlays for readability ── */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-navy/95 via-navy/70 to-navy/30" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-navy via-transparent to-navy/60" />
      <div className="absolute bottom-0 left-0 right-0 h-40 z-[1] bg-gradient-to-t from-navy to-transparent" />

      {/* ── Background glow effects ── */}
      <div className="hero-bg-glow absolute top-[-200px] right-[-100px] w-[700px] h-[700px] rounded-full bg-gold/5 blur-[150px] z-[2] transition-transform duration-1000" />
      <div className="hero-bg-glow-2 absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full bg-blue-900/20 blur-[120px] z-[2] transition-transform duration-1000" />

      {/* ── Grid pattern overlay ── */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(212,162,78,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,162,78,0.8) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <ParticleField />
      </div>

      {/* ── Animated logistics elements ── */}
      <CargoShipAnimation />
      <AirplaneAnimation />

      {/* ── CONTENT (on top of everything) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-32 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Mumbai-Based Global Freight Forwarder
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6"
          >
            Moving Your Cargo
            <span className="block text-gradient-gold mt-2">Across the World.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed max-w-lg mb-10"
          >
            Frank Link Logistics is a Mumbai-based CHA and freight forwarder
            specialising in air & sea import/export, customs clearance, and
            end-to-end cargo management across global routes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:scale-105"
            >
              <span className="relative z-10">Get a Free Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-white/15 text-white rounded-2xl font-medium hover:bg-white/5 hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
            >
              Our Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl"
          >
            <AnimatedCounter target="15+" label="Years Experience" />
            <AnimatedCounter target="500+" label="Shipments Handled" />
            <div className="glass rounded-2xl p-5 backdrop-blur-sm">
              <span className="font-display text-xl sm:text-2xl font-bold text-gold block leading-none">
                Air & Sea
              </span>
              <span className="text-text-muted text-[10px] sm:text-xs uppercase tracking-wider mt-2 block">
                Import & Export
              </span>
            </div>
            <div className="glass rounded-2xl p-5 backdrop-blur-sm">
              <span className="font-display text-xl sm:text-2xl font-bold text-gold block leading-none">
                Pan India
              </span>
              <span className="text-text-muted text-[10px] sm:text-xs uppercase tracking-wider mt-2 block">
                Coverage
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-mid to-transparent z-[3]" />
    </section>
  );
}