// src/components/security/ServiceAreaSection.tsx
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

export default function ServiceAreaSection() {
  return (
    <SectionWrapper id="service-area" className="bg-secondary/30">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Área de Servicio </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Atendemos tus necesidades de seguridad. Visítanos o contáctanos.
          </p>
          <div className="flex items-start mt-6">
            <MapPin className="h-8 w-8 text-primary mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground text-xl">Oficina Siclox Security</h3>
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
            alt="Mapa del área de servicio de Siclox Security"
            data-ai-hint="security map office"
            layout="fill"
            objectFit="cover"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
