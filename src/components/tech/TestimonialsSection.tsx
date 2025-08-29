// src/components/tech/TestimonialsSection.tsx
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const testimonials = [
  {
    quote: "Mi laptop funciona como nueva después de la reparación en Siclox Tech. ¡Servicio rápido y eficiente!",
    name: "Juan Carlos Solís",
    role: "Estudiante Universitario",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "JS",
    aiHint: "student happy"
  },
  {
    quote: "El mantenimiento preventivo que hicieron a mi PC de escritorio fue excelente. Ahora es mucho más rápida.",
    name: "Gabriela Luna",
    role: "Profesional Independiente",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "GL",
    aiHint: "freelancer professional"
  },
  {
    quote: "Pudieron recuperar archivos importantes de mi disco duro dañado. ¡Me salvaron! Muy agradecida con Siclox Tech.",
    name: "Fernando Ríos",
    role: "Fotógrafo",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "FR",
    aiHint: "photographer man"
  },
];

export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Testimonios </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Lo que nuestros clientes dicen sobre nuestro soporte técnico y servicios de hardware.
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
                  <AvatarImage src={testimonial.avatarSrc} alt={testimonial.name} data-ai-hint={testimonial.aiHint}/>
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
