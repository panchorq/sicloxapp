// src/components/lab/HeroSection.tsx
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
            Siclox Lab
            <span className="block text-primary xl:inline"> Innovación en Software</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
            Desarrollamos soluciones de software a medida, aplicaciones web y móviles, e implementamos IA para transformar tu negocio.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link href="#services">Nuestros Servicios de Lab</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link href="#contact">Consultar Proyecto</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl order-first md:order-last">
           <Image 
            src="https://placehold.co/600x400.png" 
            alt="Desarrollo de software y tecnología" 
            data-ai-hint="software development code"
            layout="fill"
            objectFit="cover"
            className="transform hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
