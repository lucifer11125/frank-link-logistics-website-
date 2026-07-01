'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: '🏆',
    title: 'Licensed & Compliant',
    desc: 'Fully GST registered and compliant with all DGFT, CBIC, and customs regulations. Authorised CHA for Mumbai customs.',
  },
  {
    icon: '💼',
    title: 'Diverse Industry Experience',
    desc: 'Experience across electronics, chemicals, marine products, textiles, industrial equipment and more.',
  },
  {
    icon: '⚡',
    title: 'Rapid Turnaround',
    desc: '24-hour response guarantee on all enquiries. Streamlined processes for fastest possible clearance and delivery.',
  },
  {
    icon: '🌐',
    title: 'Global Network',
    desc: 'Strong agent network across Germany, China, USA, Colombo, Hamburg, Mersin and 40+ countries worldwide.',
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="about" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-navy" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* ── Logistics background: warehouse/port crane silhouette ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Right side: Port crane silhouette */}
        <svg viewBox="0 0 400 600" className="absolute right-0 top-0 h-full w-auto opacity-[0.03]" preserveAspectRatio="xMidYMid slice">
          {/* Crane base */}
          <rect x="320" y="300" width="40" height="300" fill="#d4a24e" />
          {/* Crane arm */}
          <rect x="100" y="290" width="280" height="15" fill="#d4a24e" rx="3" />
          {/* Crane cable */}
          <line x1="150" y1="305" x2="150" y2="420" stroke="#d4a24e" strokeWidth="2" />
          {/* Crane hook */}
          <circle cx="150" cy="425" r="10" fill="none" stroke="#d4a24e" strokeWidth="2" />
          {/* Container on hook */}
          <rect x="120" y="435" width="60" height="40" rx="2" fill="#d4a24e" opacity="0.5" />
          {/* Crane support cables */}
          <line x1="340" y1="295" x2="200" y2="180" stroke="#d4a24e" strokeWidth="1.5" />
          <line x1="340" y1="295" x2="280" y2="180" stroke="#d4a24e" strokeWidth="1.5" />
          <rect x="180" y="175" width="120" height="10" rx="2" fill="#d4a24e" />
          {/* Warehouse building left */}
          <rect x="20" y="400" width="200" height="200" fill="#d4a24e" opacity="0.3" rx="2" />
          <rect x="40" y="420" width="40" height="30" rx="1" fill="#0a1628" opacity="0.3" />
          <rect x="100" y="420" width="40" height="30" rx="1" fill="#0a1628" opacity="0.3" />
          <rect x="160" y="420" width="40" height="30" rx="1" fill="#0a1628" opacity="0.3" />
          {/* Warehouse door */}
          <rect x="80" y="520" width="80" height="80" rx="2" fill="#0a1628" opacity="0.3" />
          {/* Second warehouse */}
          <rect x="250" y="450" width="120" height="150" fill="#d4a24e" opacity="0.2" rx="2" />
        </svg>

        {/* Subtle glow */}
        <div className="absolute top-1/2 -translate-y-1/2 right-[-200px] w-[500px] h-[500px] rounded-full bg-gold/[0.03] blur-[120px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold text-xs font-semibold tracking-[0.2em] uppercase block mb-4"
            >
              About Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Trusted Freight Partner
              <span className="block text-gradient-gold">Since Day One</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-text-muted leading-relaxed mb-10 max-w-lg"
            >
              Based in Bhandup West, Mumbai, Frank Link Logistics has built its
              reputation on reliability, speed, and transparency in international
              freight forwarding. With 15+ years of experience, we understand the
              complexities of global trade and deliver solutions that work.
            </motion.p>

            <div className="space-y-5">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-12 h-12 min-w-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-xl group-hover:bg-gold/15 group-hover:scale-110 transition-all duration-300">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{f.title}</h4>
                    <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-navy-light to-navy-mid p-8 lg:p-10 border border-gold/15 overflow-hidden">
              {/* Decorative FL watermark */}
              <div className="absolute -bottom-6 -right-4 font-display text-[10rem] font-bold text-gold/[0.04] leading-none pointer-events-none select-none">
                FL
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center font-display font-bold text-navy text-2xl mb-6 shadow-lg shadow-gold/20">
                  FL
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Frank Link Logistics
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  C-1012A, Station Plaza, Station Road,
                  <br />
                  Bhandup West, Mumbai — 400 078
                  <br />
                  Maharashtra, India
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-text-muted text-sm">
                    <span className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-sm">📞</span>
                    <span>+91 9967553507</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-muted text-sm">
                    <span className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-sm">☎️</span>
                    <span>Tel / Fax: 022 25669551</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-muted text-sm">
                    <span className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-sm">✉️</span>
                    <span>info@franklinklogistics.com</span>
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="text-gold font-bold text-sm mb-1">GSTIN: 27AADFF7532P1ZY</div>
                  <div className="text-text-muted text-xs">
                    PAN: AADFF7532P &nbsp;|&nbsp; State: Maharashtra (27)
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decoration */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border border-gold/10 rounded-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold/5 rounded-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}