// src/app/siclox-security/page.tsx
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/security/HeroSection';
import ServicesSection from '@/components/security/ServicesSection';
import GallerySection from '@/components/security/GallerySection';
import TestimonialsSection from '@/components/security/TestimonialsSection';
import FAQSection from '@/components/security/FAQSection';
import ServiceAreaSection from '@/components/security/ServiceAreaSection';
import ContactSection from '@/components/security/ContactSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Siclox Security - Soluciones de Seguridad',
  description: 'Expertos en instalación de cámaras de seguridad, alarmas y sistemas de videovigilancia.',
};

export default function SicloxSecurityPage() {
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
