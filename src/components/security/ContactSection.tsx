// src/components/security/ContactSection.tsx
"use client";

import * as React from "react";
import { useActionState } from "react"; 
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label"; // Unused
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
import { Terminal, Send, Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";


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
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Enviando...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Enviar Mensaje
        </>
      )}
    </Button>
  );
}

export default function ContactSection() {
  const [state, formAction] = useActionState(handleContactForm, initialState);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "", // Default to empty, user must select
      message: "",
    },
  });
  
  React.useEffect(() => {
    if (state.success) {
      form.reset();
    }
    if (state.errors) {
      // Set form errors manually if they come from the server action
      (Object.keys(state.errors) as Array<keyof ContactFormValues>).forEach((key) => {
        const fieldErrors = state.errors![key];
        if (fieldErrors && fieldErrors.length > 0) {
          form.setError(key, { type: "server", message: fieldErrors[0] });
        }
      });
    }
  }, [state, form]);


  return (
    <SectionWrapper id="contact">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Contáctanos </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          ¿Necesitas soluciones de seguridad? Completa el formulario y te responderemos a la brevedad.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-card p-8 rounded-xl shadow-xl">
        {state.message && !state.success && !state.errors && (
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
                  <FormMessage />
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
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Servicio de Interés </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un servicio de seguridad" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="camaras_seguridad">Instalación de Cámaras de Seguridad</SelectItem>
                      <SelectItem value="alarmas">Sistemas de Alarmas</SelectItem>
                      <SelectItem value="control_acceso">Control de Acceso</SelectItem>
                      <SelectItem value="monitoreo">Monitoreo 24/7</SelectItem>
                      <SelectItem value="consultoria_seguridad">Consultoría de Seguridad</SelectItem>
                      <SelectItem value="otro_seguridad">Otro (Seguridad)</SelectItem>
                    </SelectContent>
                  </Select>
                  <input type="hidden" name={field.name} value={field.value || ''} />
                  <FormMessage />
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
                      placeholder="Detalla tus necesidades de seguridad..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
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
