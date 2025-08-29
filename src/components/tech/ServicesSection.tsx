// src/components/tech/ServicesSection.tsx
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Laptop, HardDrive, Printer, Wrench } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const services = [
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    title: 'Reparación de PCs y Laptops',
    description: 'Diagnóstico y solución de problemas de hardware y software en todas las marcas.',
  },
  {
    icon: <HardDrive className="h-10 w-10 text-primary" />,
    title: 'Mantenimiento Preventivo',
    description: 'Limpieza interna, optimización de sistema y actualización de componentes para un rendimiento óptimo.',
  },
  {
    icon: <Printer className="h-10 w-10 text-primary" />,
    title: 'Mantenimiento de Impresoras',
    description: 'Servicio técnico para impresoras láser, de tinta, y multifuncionales.',
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: 'Recuperación de Datos',
    description: 'Intentos de recuperación de información de discos duros y dispositivos dañados.',
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Servicios de Siclox Tech</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Soluciones expertas para todos tus dispositivos y necesidades de hardware.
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
