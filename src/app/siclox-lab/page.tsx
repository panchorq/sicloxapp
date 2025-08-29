// src/app/siclox-lab/page.tsx
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/lab/HeroSection';
import ServicesSection from '@/components/lab/ServicesSection';
import GallerySection from '@/components/lab/GallerySection';
import TestimonialsSection from '@/components/lab/TestimonialsSection';
import FAQSection from '@/components/lab/FAQSection';
import ServiceAreaSection from '@/components/lab/ServiceAreaSection';
import ContactSection from '@/components/lab/ContactSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Siclox Lab - Desarrollo de Software',
  description: 'Soluciones de software a medida, desarrollo web, aplicaciones móviles y consultoría tecnológica.',
};

export default function SicloxLabPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <ServiceAreaSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
