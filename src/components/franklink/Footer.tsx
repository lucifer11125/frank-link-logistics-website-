'use client';

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(245,240,232,0.06)]">
      {/* Main footer row */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Logo */}
        <span className="text-ink font-bold text-[13px] tracking-[0.15em] uppercase select-none">
          Frank Link Logistics
        </span>

        {/* Links */}
        <div className="flex items-center gap-6 md:gap-8">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink-faint text-[12px] hover:text-ink-dim transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <span className="text-ink-faint text-[11px]">
          &copy; {new Date().getFullYear()} Frank Link Logistics
        </span>
      </div>

      {/* GSTIN bar */}
      <div className="border-t border-[rgba(245,240,232,0.04)]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint/60">
            GSTIN 27AADFF7532P1ZY
          </span>
        </div>
      </div>
    </footer>
  );
}