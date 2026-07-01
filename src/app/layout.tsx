import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frank Link Logistics | Freight Forwarding & Customs Clearance, Mumbai",
  description:
    "Mumbai-based freight forwarding, customs clearance, air & sea freight, warehousing, and door-to-door cargo solutions. Licensed CHA with 15+ years of experience.",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}