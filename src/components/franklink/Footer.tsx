'use client';

import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#060f1e] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center font-display font-bold text-navy text-sm shadow-lg shadow-gold/20 group-hover:shadow-gold/40 transition-shadow duration-300">
              FL
            </div>
            <div>
              <div className="text-white font-semibold text-sm leading-tight">
                Frank Link Logistics
              </div>
              <div className="text-text-muted text-[10px] tracking-wider uppercase">
                Global Freight Solutions
              </div>
            </div>
          </motion.a>

          {/* Links */}
          <div className="flex items-center gap-6">
            {footerLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-text-muted text-sm hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-muted text-xs"
          >
            © 2026 Frank Link Logistics. All rights reserved.
          </motion.p>
        </div>

        {/* GSTIN Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-white/[0.06] text-center text-text-muted/50 text-xs"
        >
          GSTIN: 27AADFF7532P1ZY &nbsp;|&nbsp; PAN: AADFF7532P &nbsp;|&nbsp;
          CIN No: Mumbai Jurisdiction &nbsp;|&nbsp; SAC Code: 996713
        </motion.div>
      </div>
    </footer>
  );
}