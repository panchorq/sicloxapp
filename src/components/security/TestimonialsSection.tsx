// src/components/security/TestimonialsSection.tsx
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const testimonials = [
  {
    quote: "El sistema de cámaras que instaló Siclox Security es excelente. Ahora me siento mucho más seguro en mi negocio.",
    name: "Marcos Herrera",
    role: "Dueño de Tienda",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "MH",
    aiHint: "shop owner"
  },
  {
    quote: "Respuesta rápida y profesionalismo en la instalación de la alarma para mi hogar. ¡Muy recomendados!",
    name: "Laura Fernández",
    role: "Residente Satisfecha",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "LF",
    aiHint: "woman home"
  },
  {
    quote: "El control de acceso ha mejorado la seguridad y gestión en nuestra oficina. Siclox Security hizo un gran trabajo.",
    name: "David Gómez",
    role: "Administrador de Edificio",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "DG",
    aiHint: "office manager"
  },
];

export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Testimonios </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Clientes que confían en nuestras soluciones de seguridad.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardHeader>
              <Quote className="h-8 w-8 text-primary mb-4" />
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground italic">&quot;{testimonial.quote}&quot;</p>
            </CardContent>
            <CardFooter className="mt-auto">
              <div className="flex items-center">
                <Avatar className="h-12 w-12 mr-4">
                  <AvatarImage src={testimonial.avatarSrc} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                  <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
