// src/components/tech/GallerySection.tsx
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import SectionWrapper from '@/components/SectionWrapper';

const projects = [
  { src: "https://placehold.co/600x400.png", alt: "Reparación de placa madre de laptop", hint: "laptop motherboard" },
  { src: "https://placehold.co/600x400.png", alt: "Ensamblaje de PC Gamer personalizada", hint: "pc gaming build" },
  { src: "https://placehold.co/600x400.png", alt: "Limpieza interna y optimización de PC", hint: "computer maintenance" },
  { src: "https://placehold.co/600x400.png", alt: "Actualización de componentes (RAM, SSD)", hint: "hardware upgrade" },
  { src: "https://placehold.co/600x400.png", alt: "Mantenimiento de impresora láser", hint: "laser printer" },
  { src: "https://placehold.co/600x400.png", alt: "Diagnóstico y reparación de fallas de hardware", hint: "hardware diagnostics" },
];

export default function GallerySection() {
  return (
    <SectionWrapper id="gallery" className="bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Proyectos de Siclox Tech</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Casos de éxito en reparación, mantenimiento y optimización de hardware.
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
