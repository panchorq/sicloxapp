// src/app/actions.ts
"use server";

import { z } from "zod";
import nodemailer from "nodemailer";

const ContactFormSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  service: z.string().min(1, { message: "Por favor, selecciona un servicio."}),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    service?: string[];
    message?: string[];
  };
  success: boolean;
};

// Configuración del transporter de Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465, // true para puerto 465, false para otros puertos (587 usa STARTTLS, por lo que secure es false)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  // Opciones adicionales para Outlook/Hotmail
  tls: {
    ciphers:'SSLv3',
    rejectUnauthorized: false // A veces necesario para Outlook, pero úsalo con precaución
  }
});

export async function handleContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    service: formData.get("service") ?? "", 
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Error de validación. Por favor, corrige los campos.",
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { name, email, service, message } = validatedFields.data;

  const mailOptions = {
    from: `"${name}" <${process.env.EMAIL_FROM || email}>`, 
    to: process.env.EMAIL_TO,
    replyTo: email, 
    subject: `Nuevo mensaje de contacto de ${name} - Servicio: ${service}`,
    html: `
      <h1>Nuevo mensaje de contacto</h1>
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Servicio de Interés:</strong> ${service}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${message.replace(/\n/g, "<br>")}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Correo enviado con éxito a:", process.env.EMAIL_TO);
    return {
      message: "¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.",
      success: true,
    };
  } catch (error) {
    console.error("Error al enviar el correo:", error); // Esto se registra en la consola del servidor
    
    let detailedErrorMessage = "No se pudo obtener el detalle del error específico.";
    if (error instanceof Error) {
        detailedErrorMessage = error.message;
        // Intentar obtener más información si es un error de Nodemailer
        if ((error as any).responseCode && (error as any).response) {
            detailedErrorMessage += ` (Código SMTP: ${(error as any).responseCode} - Respuesta SMTP: ${(error as any).response})`;
        } else if ((error as any).code) { // Código de error general de Nodemailer (ej. 'ECONNECTION', 'EAUTH')
             detailedErrorMessage += ` (Código Nodemailer: ${(error as any).code})`;
        }
    } else {
        // Si el error no es una instancia de Error, intentar convertirlo a string
        try {
            detailedErrorMessage = JSON.stringify(error);
        } catch (e) {
            detailedErrorMessage = String(error);
        }
    }

    return {
      message: `Ocurrió un error al enviar tu mensaje. Detalles: ${detailedErrorMessage}. Por favor, verifica la configuración de correo en .env y tu cuenta de Outlook.`,
      success: false,
    };
  }
}
