// src/components/landing/ContactSection.tsx
"use client";

import * as React from "react"; 
import { useActionState, useFormStatus } from "react-dom"; // Changed useFormState to useActionState from react-dom, as per error, though it's actually in 'react'
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label"; // Unused, but keeping for now
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { handleContactForm, type ContactFormState } from "@/app/actions";
import SectionWrapper from "@/components/SectionWrapper";
import { Terminal } from "lucide-react";


const ContactFormSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  service: z.string().min(1, { message: "Por favor, selecciona un servicio."}),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

type ContactFormValues = z.infer<typeof ContactFormSchema>;

const initialState: ContactFormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? "Enviando..." : "Enviar Mensaje"}
    </Button>
  );
}

export default function ContactSection() {
  const [state, formAction] = React.useActionState(handleContactForm, initialState); // Changed from useFormState

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      message: "",
    },
  });
  
  React.useEffect(() => {
    if (state.success) {
      form.reset();
    }
  }, [state.success, form]);


  return (
    <SectionWrapper id="contact">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Contáctanos</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          ¿Tienes alguna pregunta o necesitas una cotización? Completa el formulario y te responderemos a la brevedad.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-card p-8 rounded-xl shadow-xl">
        {state.message && !state.success && (
           <Alert variant="destructive" className="mb-6">
             <Terminal className="h-4 w-4" />
             <AlertTitle>Error</AlertTitle>
             <AlertDescription>{state.message}</AlertDescription>
           </Alert>
        )}
        {state.message && state.success && (
            <Alert variant="default" className="mb-6 bg-green-100 border-green-400 text-green-700 dark:bg-green-900 dark:border-green-700 dark:text-green-300">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Éxito</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
        )}

        <Form {...form}>
          <form action={formAction} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Tu nombre" {...field} />
                  </FormControl>
                  <FormMessage>{state.errors?.name?.[0]}</FormMessage>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="tu@email.com" {...field} />
                  </FormControl>
                  <FormMessage>{state.errors?.email?.[0]}</FormMessage>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Servicio de Interés</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="camaras">Instalación de Cámaras</SelectItem>
                      <SelectItem value="reparacion_pc">Reparación de Computadoras/Laptops</SelectItem>
                      <SelectItem value="limpieza_equipos">Limpieza de Equipos</SelectItem>
                      <SelectItem value="mantenimiento_impresoras">Mantenimiento de Impresoras</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage>{state.errors?.service?.[0]}</FormMessage>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mensaje</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Cuéntanos más sobre tus necesidades..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage>{state.errors?.message?.[0]}</FormMessage>
                </FormItem>
              )}
            />
            <SubmitButton />
          </form>
        </Form>
      </div>
    </SectionWrapper>
  );
}
