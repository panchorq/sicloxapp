// src/components/landing/TestimonialsSection.tsx
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const testimonials = [
  {
    quote: "El servicio de instalación de cámaras fue impecable. Muy profesionales y atentos a los detalles. ¡Totalmente recomendados!",
    name: "Ana Pérez",
    role: "Gerente de Operaciones",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "AP",
    aiHint: "woman smiling"
  },
  {
    quote: "Repararon mi laptop en tiempo récord y ahora funciona mejor que nueva. Excelente atención al cliente.",
    name: "Carlos López",
    role: "Diseñador Gráfico",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "CL",
    aiHint: "man glasses"
  },
  {
    quote: "La limpieza de mis equipos fue exhaustiva. Noté una gran diferencia en el rendimiento. ¡Gracias SICLOX!",
    name: "Sofía Ramírez",
    role: "Emprendedora",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "SR",
    aiHint: "business woman"
  },
];

export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Lo que dicen nuestros clientes</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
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
