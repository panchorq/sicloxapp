// src/components/lab/ServicesSection.tsx
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Code, Smartphone, Brain, CloudCog } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const services = [
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: 'Desarrollo Web y Aplicaciones',
    description: 'Creación de plataformas web robustas, escalables y aplicaciones móviles nativas e híbridas.',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    title: 'Software a Medida',
    description: 'Soluciones personalizadas que se adaptan perfectamente a los procesos y necesidades de tu empresa.',
  },
  {
    icon: <Brain className="h-10 w-10 text-primary" />,
    title: 'Inteligencia Artificial y ML',
    description: 'Implementación de IA y Machine Learning para optimizar operaciones y generar valor.',
  },
  {
    icon: <CloudCog className="h-10 w-10 text-primary" />,
    title: 'Consultoría Tecnológica',
    description: 'Asesoramiento estratégico para la adopción de nuevas tecnologías y transformación digital.',
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Servicios de Siclox Lab</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Impulsamos la innovación a través de soluciones de software de vanguardia.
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
