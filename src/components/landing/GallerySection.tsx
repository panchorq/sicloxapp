// src/components/landing/GallerySection.tsx
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import SectionWrapper from '@/components/SectionWrapper';

const projects = [
  { src: "https://placehold.co/600x400.png", alt: "Instalación de cámaras en oficina", hint: "security office" },
  { src: "https://placehold.co/600x400.png", alt: "Reparación de laptop", hint: "laptop repair" },
  { src: "https://placehold.co/600x400.png", alt: "Limpieza interna de PC Gamer", hint: "computer cleaning" },
  { src: "https://placehold.co/600x400.png", alt: "Mantenimiento de impresora multifuncional", hint: "printer service" },
  { src: "https://placehold.co/600x400.png", alt: "Sistema de seguridad residencial", hint: "home security" },
  { src: "https://placehold.co/600x400.png", alt: "Configuración de red para pequeña empresa", hint: "network setup" },
];

export default function GallerySection() {
  return (
    <SectionWrapper id="gallery" className="bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Nuestros Proyectos</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Un vistazo a algunos de nuestros trabajos realizados con dedicación y profesionalismo.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
            <CardContent className="p-0">
              <div className="relative aspect-video w-full">
                <Image
                  src={project.src}
                  alt={project.alt}
                  data-ai-hint={project.hint}
                  layout="fill"
                  objectFit="cover"
                  className="transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
