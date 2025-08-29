// src/components/landing/ServicesSection.tsx
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, Laptop, Printer, Sparkles, Wrench } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const services = [
  {
    icon: <Camera className="h-10 w-10 text-primary" />,
    title: 'Instalación de Cámaras de Seguridad',
    description: 'Protege tu hogar o negocio con sistemas de videovigilancia profesionales y de alta definición.',
  },
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    title: 'Reparación de Computadoras y Laptops',
    description: 'Soluciones rápidas y efectivas para problemas de hardware y software en tus equipos.',
  },
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: 'Limpieza de Equipos Informáticos',
    description: 'Mantenimiento preventivo para prolongar la vida útil y optimizar el rendimiento de tus dispositivos.',
  },
  {
    icon: <Printer className="h-10 w-10 text-primary" />,
    title: 'Mantenimiento de Impresoras',
    description: 'Servicio técnico especializado para asegurar el funcionamiento óptimo de tus impresoras.',
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Nuestros Servicios</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Ofrecemos una gama completa de servicios digitales para satisfacer tus necesidades tecnológicas.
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
