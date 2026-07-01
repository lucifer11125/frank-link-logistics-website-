'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const contactDetails = [
  { icon: '📍', label: 'Address', value: 'C-1012A, Station Plaza, Station Road, Bhandup West, Mumbai — 400 078' },
  { icon: '📞', label: 'Phone', value: '+91 9967553507' },
  { icon: '☎️', label: 'Tel / Fax', value: '022 25669551' },
  { icon: '✉️', label: 'Email', value: 'info@franklinklogistics.com' },
  { icon: '🕐', label: 'Working Hours', value: 'Monday – Saturday: 9:00 AM – 6:00 PM' },
];

const shipmentTypes = [
  'Air Import',
  'Air Export',
  'Sea Import',
  'Sea Export',
  'Customs Clearance Only',
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState({
    Name: '',
    Company: '',
    Phone: '',
    Email: '',
    'Shipment Type': 'Air Import',
    Route: '',
    'Cargo Description': '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'a25d4c23-5317-4cc7-8012-8579ca534278',
          subject: 'New Website Enquiry',
          from_name: 'Frank Link Logistics Website',
          ...formState,
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-navy" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* ── Port/dock background illustration ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMax slice" className="absolute bottom-0 left-0 opacity-[0.03]">
          {/* Water */}
          <rect x="0" y="500" width="1400" height="300" fill="#1a3a5c" />
          {/* Dock/pier */}
          <rect x="0" y="480" width="1400" height="30" fill="#d4a24e" rx="2" />
          {/* Dock pillars */}
          <rect x="100" y="480" width="15" height="60" fill="#d4a24e" />
          <rect x="350" y="480" width="15" height="60" fill="#d4a24e" />
          <rect x="600" y="480" width="15" height="60" fill="#d4a24e" />
          <rect x="850" y="480" width="15" height="60" fill="#d4a24e" />
          <rect x="1100" y="480" width="15" height="60" fill="#d4a24e" />
          <rect x="1300" y="480" width="15" height="60" fill="#d4a24e" />
          {/* Ship at dock */}
          <rect x="400" y="430" width="300" height="55" rx="4" fill="#d4a24e" opacity="0.5" />
          <rect x="420" y="410" width="60" height="25" rx="2" fill="#d4a24e" opacity="0.4" />
          <rect x="500" y="400" width="8" height="35" fill="#d4a24e" opacity="0.4" />
          {/* Containers on dock */}
          <rect x="50" y="445" width="40" height="35" rx="2" fill="#c0392b" opacity="0.3" />
          <rect x="95" y="445" width="40" height="35" rx="2" fill="#2980b9" opacity="0.3" />
          <rect x="140" y="445" width="40" height="35" rx="2" fill="#27ae60" opacity="0.3" />
          <rect x="50" y="410" width="40" height="35" rx="2" fill="#d4a24e" opacity="0.3" />
          <rect x="95" y="410" width="40" height="35" rx="2" fill="#8e44ad" opacity="0.3" />
          {/* Stacked containers right side */}
          <rect x="800" y="445" width="40" height="35" rx="2" fill="#2980b9" opacity="0.3" />
          <rect x="845" y="445" width="40" height="35" rx="2" fill="#d4a24e" opacity="0.3" />
          <rect x="890" y="445" width="40" height="35" rx="2" fill="#c0392b" opacity="0.3" />
          <rect x="820" y="410" width="40" height="35" rx="2" fill="#27ae60" opacity="0.3" />
          <rect x="865" y="410" width="40" height="35" rx="2" fill="#2980b9" opacity="0.3" />
          {/* Forklift */}
          <rect x="250" y="455" width="30" height="20" rx="2" fill="#d4a24e" opacity="0.4" />
          <rect x="280" y="450" width="3" height="30" fill="#d4a24e" opacity="0.4" />
          <rect x="283" y="445" width="15" height="3" fill="#d4a24e" opacity="0.4" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gold/[0.03] blur-[120px] z-0" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Request a
            <span className="block text-gradient-gold">Quote</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <p className="text-text-muted leading-relaxed mb-8">
              Tell us about your shipment and our team will get back to you within
              24 hours with the best available rates.
            </p>
            <div className="space-y-5">
              {contactDetails.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-11 h-11 min-w-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-base group-hover:bg-gold/15 transition-colors duration-300">
                    {d.icon}
                  </div>
                  <div>
                    <h5 className="text-gold text-xs font-semibold uppercase tracking-wider mb-1">
                      {d.label}
                    </h5>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {d.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-gradient-to-br from-gold/10 to-navy-light border border-gold/20 p-12 text-center"
              >
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Enquiry Sent!
                </h3>
                <p className="text-text-muted">
                  We&apos;ll get back to you within 24 hours with the best rates.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-surface border border-white/[0.06] p-7 lg:p-10 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { name: 'Name', placeholder: 'Full name', type: 'text' },
                    { name: 'Company', placeholder: 'Company name', type: 'text' },
                    { name: 'Phone', placeholder: '+91 XXXXX XXXXX', type: 'tel' },
                    { name: 'Email', placeholder: 'you@company.com', type: 'email' },
                  ].map((field) => (
                    <div key={field.name} className="relative">
                      <label className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2 block">
                        {field.name}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        required
                        value={formState[field.name as keyof typeof formState]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField(field.name)}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 ${
                          focusedField === field.name
                            ? 'border-gold/50 shadow-[0_0_20px_rgba(212,162,78,0.08)]'
                            : 'border-white/[0.08] hover:border-white/15'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2 block">
                      Shipment Type
                    </label>
                    <select
                      name="Shipment Type"
                      value={formState['Shipment Type']}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('Shipment Type')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-300 appearance-none cursor-pointer ${
                        focusedField === 'Shipment Type'
                          ? 'border-gold/50 shadow-[0_0_20px_rgba(212,162,78,0.08)]'
                          : 'border-white/[0.08] hover:border-white/15'
                      }`}
                      style={{ backgroundImage: 'none' }}
                    >
                      {shipmentTypes.map((t) => (
                        <option key={t} value={t} className="bg-navy text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2 block">
                      Origin / Destination
                    </label>
                    <input
                      type="text"
                      name="Route"
                      placeholder="e.g. Mumbai to Hamburg"
                      value={formState.Route}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('Route')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 ${
                        focusedField === 'Route'
                          ? 'border-gold/50 shadow-[0_0_20px_rgba(212,162,78,0.08)]'
                          : 'border-white/[0.08] hover:border-white/15'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2 block">
                    Cargo Description
                  </label>
                  <textarea
                    name="Cargo Description"
                    placeholder="Describe your cargo, weight, dimensions..."
                    rows={4}
                    value={formState['Cargo Description']}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('Cargo Description')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 resize-none ${
                      focusedField === 'Cargo Description'
                        ? 'border-gold/50 shadow-[0_0_20px_rgba(212,162,78,0.08)]'
                        : 'border-white/[0.08] hover:border-white/15'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-sm rounded-2xl hover:shadow-xl hover:shadow-gold/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Send Enquiry →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}