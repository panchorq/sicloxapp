// src/components/security/ServicesSection.tsx
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, ShieldAlert, DoorOpen, Video } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const services = [
  {
    icon: <Camera className="h-10 w-10 text-primary" />,
    title: 'Instalación de Cámaras de Seguridad',
    description: 'Sistemas de videovigilancia HD, IP, y PTZ para interiores y exteriores.',
  },
  {
    icon: <ShieldAlert className="h-10 w-10 text-primary" />,
    title: 'Sistemas de Alarmas',
    description: 'Alarmas monitoreadas y autónomas, con sensores de movimiento, apertura y más.',
  },
  {
    icon: <DoorOpen className="h-10 w-10 text-primary" />,
    title: 'Control de Acceso',
    description: 'Soluciones de control de acceso biométrico, con tarjeta o código para empresas y residencias.',
  },
  {
    icon: <Video className="h-10 w-10 text-primary" />,
    title: 'Monitoreo y Mantenimiento',
    description: 'Servicios de monitoreo CCTV 24/7 y planes de mantenimiento preventivo y correctivo.',
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Servicios de Seguridad</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Ofrecemos soluciones completas para proteger lo que más te importa.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <Card key={service.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardHeader className="items-center text-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                {service.icon}
              </div>
              <CardTitle className="text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center flex-grow">
              <CardDescription>{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
