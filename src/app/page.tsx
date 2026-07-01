'use client';

import Navbar from '@/components/franklink/Navbar';
import Hero from '@/components/franklink/Hero';
import Services from '@/components/franklink/Services';
import About from '@/components/franklink/About';
import Clients from '@/components/franklink/Clients';
import Contact from '@/components/franklink/Contact';
import Footer from '@/components/franklink/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}