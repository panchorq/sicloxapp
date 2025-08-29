// src/components/tech/FAQSection.tsx
"use client";

import { useEffect, useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { generateFaq, type GenerateFaqOutput, type GenerateFaqInput } from '@/ai/flows/generate-faq';
import SectionWrapper from '@/components/SectionWrapper';
import { Loader2, AlertCircle, HelpCircle } from 'lucide-react';

const initialClientInquiriesTech = `
  Preguntas frecuentes sobre Siclox Tech:
  - ¿Qué marcas de computadoras y laptops reparan?
  - ¿Cuánto tiempo toma una reparación típica de hardware?
  - ¿Qué incluye el servicio de mantenimiento preventivo para PC/Laptop?
  - ¿Pueden recuperar datos de un disco duro dañado?
  - ¿Realizan limpieza interna de equipos (polvo, pasta térmica)?
  - ¿Venden componentes o solo ofrecen servicio técnico?
  - ¿Qué garantía ofrecen en las reparaciones de hardware?
  - ¿Dan servicio a domicilio para reparaciones?
`;

export default function FAQSection() {
  const [faqItems, setFaqItems] = useState<GenerateFaqOutput['faqItems']>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFaqData() {
      try {
        setIsLoading(true);
        setError(null);
        const input: GenerateFaqInput = { clientInquiries: initialClientInquiriesTech };
        const result = await generateFaq(input);
        if (result && result.faqItems) {
          setFaqItems(result.faqItems);
        } else {
          setError("No se pudieron generar las preguntas frecuentes de Tech. Inténtalo de nuevo más tarde.");
          setFaqItems([]);
        }
      } catch (e) {
        console.error("Error generating Tech FAQ:", e);
        setError("Ocurrió un error al generar las preguntas frecuentes de Tech. Por favor, inténtalo más tarde.");
        setFaqItems([]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFaqData();
  }, []);

  return (
    <SectionWrapper id="faq" className="bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Preguntas Frecuentes </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Todo lo que necesitas saber sobre nuestros servicios de hardware y soporte técnico.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {isLoading && (
          <div className="flex flex-col items-center justify-center p-8 bg-card rounded-lg shadow-md">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Generando preguntas de Tech...</p>
          </div>
        )}
        {error && !isLoading && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {!isLoading && !error && faqItems && faqItems.length > 0 && (
          <Accordion type="single" collapsible className="w-full bg-card p-6 rounded-xl shadow-xl">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left hover:no-underline text-base md:text-lg font-medium">
                  <div className="flex items-center">
                    <HelpCircle className="h-5 w-5 mr-3 text-primary flex-shrink-0" />
                    {item.question}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm md:text-base pl-8">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
         {!isLoading && !error && (!faqItems || faqItems.length === 0) && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>No hay preguntas frecuentes</AlertTitle>
            <AlertDescription>
              Actualmente no hay preguntas frecuentes de Tech disponibles.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </SectionWrapper>
  );
}
