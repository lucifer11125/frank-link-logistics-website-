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

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      const bg = heroRef.current.querySelector('.hero-bg-glow') as HTMLElement;
      if (bg) {
        bg.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
      }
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
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-mid to-navy" />
      <div className="hero-bg-glow absolute top-[-200px] right-[-100px] w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px] transition-transform duration-1000" />
      <div className="absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full bg-navy-light/30 blur-[100px]" />
      
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(212,162,78,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,162,78,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* 3D Particles Background */}
      <div className="absolute inset-0 z-0">
        <ParticleField />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 mb-8"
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
              className="text-text-muted text-base sm:text-lg leading-relaxed max-w-lg mb-10"
            >
              Frank Link Logistics is a Mumbai-based CHA and freight forwarder
              specialising in air & sea import/export, customs clearance, and
              end-to-end cargo management across global routes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 hover:scale-105"
              >
                <span className="relative z-10">Get a Free Quote</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="#services"
                className="px-8 py-4 border border-white/15 text-white rounded-2xl font-medium hover:bg-white/5 hover:border-white/30 transition-all duration-300"
              >
                Our Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="grid grid-cols-2 gap-3 max-w-md"
            >
              <AnimatedCounter target="15+" label="Years Experience" />
              <AnimatedCounter target="500+" label="Shipments Handled" />
              <div className="glass rounded-2xl p-5">
                <span className="font-display text-2xl font-bold text-gold block leading-none">
                  Air & Sea
                </span>
                <span className="text-text-muted text-xs uppercase tracking-wider mt-2 block">
                  Import & Export
                </span>
              </div>
              <div className="glass rounded-2xl p-5">
                <span className="font-display text-2xl font-bold text-gold block leading-none">
                  Pan India
                </span>
                <span className="text-text-muted text-xs uppercase tracking-wider mt-2 block">
                  Coverage
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right - 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:block relative h-[500px] xl:h-[600px]"
          >
            <Globe3D />
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute top-20 -left-4 glass rounded-2xl px-5 py-3 glow-gold-sm animate-float"
            >
              <div className="text-gold font-bold text-sm">Mumbai HQ</div>
              <div className="text-text-muted text-xs">Bhandup West</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="absolute bottom-24 -right-4 glass rounded-2xl px-5 py-3 glow-gold-sm animate-float-delayed"
            >
              <div className="text-gold font-bold text-sm">JNPT Port</div>
              <div className="text-text-muted text-xs">Nhava Sheva</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-mid to-transparent z-20" />
    </section>
  );
}