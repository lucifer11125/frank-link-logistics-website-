'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';

const clients = [
  'Pulsotronic India Technology LLP',
  'Lifeline Technologies',
  'Nichem Solutions',
  'Roto Leaner Technology Pvt Ltd',
  'Broad Bizz',
  'Sal S Marine Products',
  'EMU Lines Pvt Ltd',
  'Total Transport Systems Ltd',
  'Virya Logistics Technologies',
  'HEM Clearing Agency',
  'Champs Corporation',
];

const destinations = ['Germany', 'China', 'USA', 'Colombo', 'Hamburg', 'Mersin', 'Dubai', 'Singapore'];

export default function Clients() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="clients" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-navy-mid" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* ── World map dotted background ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.035]">
        <svg width="100%" height="100%" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0">
          {/* Simplified world map dots - major landmasses */}
          {/* North America */}
          <circle cx="200" cy="150" r="80" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          <circle cx="180" cy="180" r="60" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          {/* Europe */}
          <circle cx="550" cy="130" r="50" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          <circle cx="580" cy="160" r="30" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          {/* Africa */}
          <ellipse cx="560" cy="320" rx="45" ry="80" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          {/* Asia */}
          <circle cx="750" cy="170" r="70" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          <circle cx="820" cy="200" r="50" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          {/* India - highlighted */}
          <ellipse cx="720" cy="250" rx="25" ry="40" fill="none" stroke="#d4a24e" strokeWidth="1" />
          <circle cx="720" cy="240" r="5" fill="#d4a24e" opacity="0.5" />
          <text x="720" y="235" textAnchor="middle" fill="#d4a24e" fontSize="8" opacity="0.5">MUM</text>
          {/* Australia */}
          <ellipse cx="900" cy="400" rx="50" ry="30" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          {/* South America */}
          <ellipse cx="280" cy="380" rx="35" ry="70" fill="none" stroke="#d4a24e" strokeWidth="0.5" strokeDasharray="4,4" />
          
          {/* Shipping routes from Mumbai */}
          <motion.line x1="720" y1="250" x2="550" y2="130" stroke="#d4a24e" strokeWidth="0.8" strokeDasharray="6,6"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.5 }} />
          <motion.line x1="720" y1="250" x2="820" y2="200" stroke="#d4a24e" strokeWidth="0.8" strokeDasharray="6,6"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.7 }} />
          <motion.line x1="720" y1="250" x2="180" y2="180" stroke="#d4a24e" strokeWidth="0.8" strokeDasharray="6,6"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.9 }} />
          <motion.line x1="720" y1="250" x2="770" y2="350" stroke="#d4a24e" strokeWidth="0.8" strokeDasharray="6,6"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 1.1 }} />
        </svg>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Who We Serve
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Trusted by Leading
            <span className="block text-gradient-gold">Companies</span>
          </h2>
          <p className="text-text-muted max-w-xl leading-relaxed">
            We are proud to serve a diverse range of exporters, importers, and
            manufacturers across India.
          </p>
        </motion.div>

        {/* Client Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {clients.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-3 px-5 py-4 rounded-2xl bg-surface border border-white/[0.06] hover:border-gold/25 hover:bg-gold/[0.04] transition-all duration-300"
            >
              <div className="w-2 h-2 min-w-2 rounded-full bg-gold group-hover:shadow-[0_0_8px_rgba(212,162,78,0.6)] transition-shadow duration-300" />
              <span className="text-text-muted text-sm font-medium group-hover:text-white/80 transition-colors duration-300">
                {client}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Destinations Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-8 lg:p-10 overflow-hidden border-gradient"
        >
          <div className="absolute inset-0 bg-gold/[0.04]" />
          <div className="relative z-10 text-center">
            <div className="text-text-muted text-sm mb-4">
              Handling exports to major destinations worldwide
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {destinations.map((dest, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] text-white text-sm font-medium hover:bg-gold/10 hover:border-gold/20 transition-all duration-300 cursor-default"
                >
                  {dest}
                </motion.span>
              ))}
              <span className="px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-semibold">
                & 40+ More
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}