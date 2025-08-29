// src/components/security/GallerySection.tsx
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import SectionWrapper from '@/components/SectionWrapper';

const projects = [
  { src: "https://placehold.co/600x400.png", alt: "Instalación de cámaras en oficina", hint: "security office" },
  { src: "https://placehold.co/600x400.png", alt: "Sistema de alarma residencial", hint: "home alarm" },
  { src: "https://placehold.co/600x400.png", alt: "Control de acceso biométrico", hint: "fingerprint access" },
  { src: "https://placehold.co/600x400.png", alt: "Monitoreo CCTV para comercio", hint: "cctv retail" },
  { src: "https://placehold.co/600x400.png", alt: "Cámaras de seguridad exteriores", hint: "outdoor camera" },
  { src: "https://placehold.co/600x400.png", alt: "Configuración de DVR/NVR", hint: "dvr setup" },
];

export default function GallerySection() {
  return (
    <SectionWrapper id="gallery" className="bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Proyectos de Seguridad</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Ejemplos de nuestras instalaciones y soluciones de seguridad implementadas.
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
