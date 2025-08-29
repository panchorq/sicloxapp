// src/app/siclox-tech/page.tsx
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/tech/HeroSection';
import ServicesSection from '@/components/tech/ServicesSection';
import GallerySection from '@/components/tech/GallerySection';
import TestimonialsSection from '@/components/tech/TestimonialsSection';
import FAQSection from '@/components/tech/FAQSection';
import ServiceAreaSection from '@/components/tech/ServiceAreaSection';
import ContactSection from '@/components/tech/ContactSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Siclox Tech - Soluciones de Hardware',
  description: 'Reparación de computadoras y laptops, mantenimiento de hardware, limpieza de equipos y venta de componentes.',
};

export default function SicloxTechPage() {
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
