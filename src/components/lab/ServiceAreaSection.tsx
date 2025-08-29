// src/components/lab/ServiceAreaSection.tsx
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

export default function ServiceAreaSection() {
  return (
    <SectionWrapper id="service-area" className="bg-secondary/30">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Colaboración Global </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Siclox Lab ofrece servicios de desarrollo de software y consultoría a nivel nacional e internacional. Contáctanos para discutir tu proyecto.
          </p>
          <div className="flex items-start mt-6">
            <MapPin className="h-8 w-8 text-primary mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground text-xl">Oficina Principal Siclox Lab</h3>
              <p className="text-muted-foreground">
                Av. Cardenal Samore 2171, Curauma<br />
                Valparaiso<br />
                Teléfono: 9 5090 3000
              </p>
            </div>
          </div>
        </div>
        <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-xl">
          <Image
            src="https://placehold.co/800x500.png"
            alt="Mapa de colaboración de Siclox Lab"
            data-ai-hint="world map technology"
            layout="fill"
            objectFit="cover"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
