import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frank Link Logistics | Global Freight & Customs Solutions",
  description:
    "Frank Link Logistics is a Mumbai-based CHA and freight forwarder specialising in air & sea import/export, customs clearance, and end-to-end cargo management across global routes.",
  keywords: [
    "Frank Link Logistics",
    "freight forwarding",
    "customs clearance",
    "CHA Mumbai",
    "air import export",
    "sea freight",
    "cargo handling",
    "international shipping",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>FL</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-navy text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}