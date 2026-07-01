'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/franklink/Navbar';
import Hero from '@/components/franklink/Hero';
import Services from '@/components/franklink/Services';
import About from '@/components/franklink/About';
import Clients from '@/components/franklink/Clients';
import Contact from '@/components/franklink/Contact';
import Footer from '@/components/franklink/Footer';

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP scroll-triggered animations for sections
    let ctx: ReturnType<typeof import('gsap')['default']['context']> | undefined;
    
    (async () => {
      const gsap = (await import('gsap')).default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Parallax effect for section backgrounds
        gsap.utils.toArray<HTMLElement>('[data-parallax-bg]').forEach((el) => {
          gsap.to(el, {
            y: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

        // Animate all section headings on scroll
        gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          });
        });
      }, mainRef);
    })();

    return () => {
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col">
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