// src/components/landing/HeroSection.tsx
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <SectionWrapper id="hero" className="bg-gradient-to-br from-background to-secondary/30 pt-24 md:pt-32 lg:pt-40">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Soluciones Digitales
            <span className="block text-primary xl:inline"> Confiables para tu Negocio</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
            En SICLOX, ofrecemos servicios expertos en instalación de cámaras de seguridad, reparación de equipos informáticos y mantenimiento de impresoras. Tu tranquilidad y eficiencia son nuestra prioridad.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link href="#services">Nuestros Servicios</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link href="#contact">Solicitar Cotización</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl order-first md:order-last">
           <Image 
            src="https://placehold.co/600x400.png" 
            alt="Servicios digitales y seguridad" 
            data-ai-hint="technology security"
            layout="fill"
            objectFit="cover"
            className="transform hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
