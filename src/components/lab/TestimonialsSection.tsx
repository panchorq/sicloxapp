// src/components/lab/TestimonialsSection.tsx
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const testimonials = [
  {
    quote: "Siclox Lab desarrolló nuestra plataforma web superando nuestras expectativas. El equipo es muy profesional y ágil.",
    name: "Elena Vargas",
    role: "CEO de Innovatech",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "EV",
    aiHint: "ceo woman"
  },
  {
    quote: "La aplicación móvil que crearon para nosotros ha sido un éxito total. Intuitiva y con un gran diseño.",
    name: "Roberto Jiménez",
    role: "Director de Marketing",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "RJ",
    aiHint: "marketing director"
  },
  {
    quote: "Gracias a la consultoría de Siclox Lab, optimizamos nuestros procesos tecnológicos y redujimos costos.",
    name: "Patricia Méndez",
    role: "Gerente de TI",
    avatarSrc: "https://placehold.co/100x100.png",
    avatarFallback: "PM",
    aiHint: "it manager"
  },
];

export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Testimonios</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Nuestros clientes hablan sobre el impacto de nuestras soluciones de software.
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
