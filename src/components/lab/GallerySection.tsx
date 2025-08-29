// src/components/lab/GallerySection.tsx
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import SectionWrapper from '@/components/SectionWrapper';

const projects = [
  { src: "https://placehold.co/600x400.png", alt: "Desarrollo de aplicación web", hint: "web application" },
  { src: "https://placehold.co/600x400.png", alt: "Diseño de interfaz de usuario móvil", hint: "mobile ui" },
  { src: "https://placehold.co/600x400.png", alt: "Dashboard de análisis de datos", hint: "data dashboard" },
  { src: "https://placehold.co/600x400.png", alt: "Integración API para e-commerce", hint: "api integration" },
  { src: "https://placehold.co/600x400.png", alt: "Plataforma SaaS personalizada", hint: "saas platform" },
  { src: "https://placehold.co/600x400.png", alt: "Consultoría tecnológica para startup", hint: "tech consulting" },
];

export default function GallerySection() {
  return (
    <SectionWrapper id="gallery" className="bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Proyectos de Siclox Lab</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Muestras de nuestras soluciones de software y desarrollos innovadores.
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
