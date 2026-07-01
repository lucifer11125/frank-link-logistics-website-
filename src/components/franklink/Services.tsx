'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const mainServices = [
  {
    icon: '🚛',
    title: 'Transportation (Road)',
    desc: 'Reliable road transportation services across India with fleet management, route optimisation, and real-time tracking for all your overland cargo needs.',
  },
  {
    icon: '📋',
    title: 'Clearing & Forwarding Agent',
    desc: 'End-to-end clearing and forwarding services handling customs formalities, documentation, and coordination with ports, airports, and border checkpoints.',
  },
  {
    icon: '🔗',
    title: 'Logistics Solutions',
    desc: 'Comprehensive logistics management including supply chain optimisation, multi-modal transport planning, and warehousing integration for seamless operations.',
  },
  {
    icon: '🛃',
    title: 'Custom Clearing Agent',
    desc: 'Licensed Custom House Agent (CHA) authorised for Mumbai customs. Expert handling of all customs documentation, duty assessment, and regulatory compliance.',
  },
  {
    icon: '🛡️',
    title: 'Marine Insurance',
    desc: 'Complete marine cargo insurance coverage for shipments across sea and air. We arrange comprehensive protection against loss, damage, and transit risks.',
  },
  {
    icon: '🏭',
    title: 'Warehousing / Dock Stuffing',
    desc: 'Secure warehousing facilities and professional dock stuffing services at JNPT, Nhava Sheva, and Mumbai ports for efficient cargo consolidation.',
  },
  {
    icon: '🌍',
    title: 'International Freight Forwarders',
    desc: 'Global freight forwarding with a network of trusted agents across 40+ countries. We manage complex international shipments from origin to destination.',
  },
  {
    icon: '🚢',
    title: 'Sea Freight Forwarding',
    desc: 'FCL and LCL sea freight services via JNPT, Nhava Sheva, and all major Indian ports. Competitive rates with major shipping lines worldwide.',
  },
  {
    icon: '✈️',
    title: 'Air Freight Forwarding',
    desc: 'Fast and reliable air freight from Sahar Air Cargo (Mumbai) and all major Indian airports. Time-critical shipments handled with priority clearance.',
  },
  {
    icon: '🏠',
    title: 'Door to Door Services',
    desc: 'Complete door-to-door logistics solutions covering pickup, transport, customs, and final delivery. Single point of contact for your entire shipment.',
  },
  {
    icon: '📦',
    title: 'Cargo Handling Services',
    desc: 'Professional cargo handling including packing, palletisation, loading/unloading, and specialised handling for heavy, oversized, and sensitive cargo.',
  },
];

const additionalServices = [
  {
    icon: '🌿',
    title: 'Fumigation & Phytosanitary Certificate',
    desc: 'Professional fumigation services and phytosanitary certification for agricultural and plant-based exports complying with international quarantine requirements.',
  },
  {
    icon: '🏗️',
    title: 'Palletisation & Fumigation',
    desc: 'Expert palletisation services combined with fumigation treatment for export-ready cargo, ensuring compliance with destination country regulations.',
  },
  {
    icon: '📊',
    title: 'Export Import Consultancy',
    desc: 'Expert consultancy on export-import procedures, duty structures, trade agreements, and regulatory compliance to optimise your international trade operations.',
  },
  {
    icon: '📜',
    title: 'Certificate of Origin & Document Legalisation',
    desc: 'Processing of Certificates of Origin and legalisation of documents through consulates and chambers of commerce for smooth customs clearance worldwide.',
  },
];

function ServiceCard({ service, index }: { service: typeof mainServices[0]; index: number }) {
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

  return (
    <section id="services" className="relative py-28 lg:py-36 overflow-hidden">
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-navy-mid" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* ── Logistics SVG background: shipping containers pattern ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="containers" x="0" y="0" width="200" height="120" patternUnits="userSpaceOnUse">
              <rect x="10" y="20" width="60" height="35" rx="3" fill="none" stroke="#d4a24e" strokeWidth="1" />
              <line x1="30" y1="20" x2="30" y2="55" stroke="#d4a24e" strokeWidth="0.5" />
              <line x1="50" y1="20" x2="50" y2="55" stroke="#d4a24e" strokeWidth="0.5" />
              <rect x="100" y="60" width="80" height="45" rx="3" fill="none" stroke="#d4a24e" strokeWidth="1" />
              <line x1="120" y1="60" x2="120" y2="105" stroke="#d4a24e" strokeWidth="0.5" />
              <line x1="140" y1="60" x2="140" y2="105" stroke="#d4a24e" strokeWidth="0.5" />
              <line x1="160" y1="60" x2="160" y2="105" stroke="#d4a24e" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#containers)" />
        </svg>
      </div>

      {/* ── Animated dashed shipping route line ── */}
      <div className="absolute top-0 left-0 right-0 bottom-0 z-0 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" className="opacity-[0.06]">
          <motion.path
            d="M-100,200 C200,100 400,400 700,150 S1200,350 1600,100"
            stroke="#d4a24e"
            strokeWidth="2"
            fill="none"
            strokeDasharray="10,10"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3, ease: 'linear' }}
          />
        </svg>
      </div>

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
          {mainServices.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/20" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase whitespace-nowrap">
              Additional Services
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/20" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {additionalServices.map((service, i) => (
              <ServiceCard key={`add-${i}`} service={service} index={i + 11} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}