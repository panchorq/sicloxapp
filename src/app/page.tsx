// src/app/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Cpu, FlaskConical, ShieldCheck, Settings } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const sections = [
  {
    name: 'Siclox Lab',
    href: '/siclox-lab',
    icon: <FlaskConical className="h-12 w-12 text-primary" />,
    description: 'Soluciones de software innovadoras y desarrollo a medida para potenciar tu negocio.',
    cta: 'Explorar Siclox Lab',
  },
  {
    name: 'Siclox Tech',
    href: '/siclox-tech',
    icon: <Cpu className="h-12 w-12 text-primary" />,
    description: 'Servicios expertos en hardware, reparación de equipos, mantenimiento y optimización.',
    cta: 'Descubrir Siclox Tech',
  },
  {
    name: 'Siclox Security',
    href: '/siclox-security',
    icon: <ShieldCheck className="h-12 w-12 text-primary" />,
    description: 'Instalación y mantenimiento de sistemas de seguridad, cámaras y alarmas para tu tranquilidad.',
    cta: 'Conocer Siclox Security',
  },
];

export default function WelcomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased">
      <Header />
      <main className="flex-grow container mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <Settings className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Bienvenido a SICLOX
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Tu socio integral en soluciones digitales. Elige la división que mejor se adapte a tus necesidades.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {sections.map((section) => (
            <Link key={section.name} href={section.href} passHref>
              <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col cursor-pointer ring-1 ring-transparent hover:ring-primary">
                <CardHeader className="items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {section.icon}
                  </div>
                  <CardTitle className="text-2xl">{section.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center flex-grow">
                  <CardDescription className="text-base">{section.description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0 text-center">
                   <p className="font-semibold text-primary hover:underline">{section.cta}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
