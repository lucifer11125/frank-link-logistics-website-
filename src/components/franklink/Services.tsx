'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    icon: '✈️',
    title: 'Air Import & Export',
    desc: 'Fast and reliable air freight solutions from all major Indian airports including Mumbai (Sahar Air Cargo), with seamless customs clearance and delivery.',
  },
  {
    icon: '🚢',
    title: 'Sea Import & Export',
    desc: 'Full container load (FCL) and less than container load (LCL) sea freight services via JNPT, NHAVA Sheva, and other major Indian ports.',
  },
  {
    icon: '📋',
    title: 'Customs Clearance (CHA)',
    desc: 'Licensed Custom House Agent services. We handle all documentation, duty payments, and regulatory compliance for smooth customs clearance.',
  },
  {
    icon: '📦',
    title: 'Cargo Handling & Packing',
    desc: 'Professional packing, palletisation, loading/unloading, and cargo handling services. Specialised in heavy and sensitive cargo.',
  },
  {
    icon: '🗺️',
    title: 'Freight Commission & Forwarding',
    desc: 'We negotiate best freight rates on your behalf with airlines and shipping lines, acting as your trusted freight commission agent.',
  },
  {
    icon: '📑',
    title: 'Documentation & Compliance',
    desc: 'Bill of Lading, Airway Bill, SB filing, invoice verification, and all export-import documentation handled end-to-end.',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 15);
    setRotateY((centerX - x) / 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.1s ease-out',
      }}
      className="group relative rounded-3xl p-7 bg-surface border border-white/[0.06] hover:border-gold/30 cursor-default overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/[0.06] to-transparent pointer-events-none" />
      
      {/* Top line accent */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:bg-gold/15 transition-all duration-300">
          {service.icon}
        </div>
        <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-gold-light transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed">
          {service.desc}
        </p>
      </div>

      {/* Corner decoration */}
      <div className="absolute -bottom-2 -right-2 w-24 h-24 rounded-full border border-gold/5 group-hover:border-gold/15 transition-colors duration-500" />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-mid" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5 text-white">
            Comprehensive Logistics
            <span className="block text-gradient-gold">Solutions</span>
          </h2>
          <p className="text-text-muted max-w-xl leading-relaxed">
            From customs clearance to door-to-door delivery, we handle every aspect
            of your international freight needs with precision and care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}