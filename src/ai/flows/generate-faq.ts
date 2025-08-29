// src/ai/flows/generate-faq.ts
'use server';

/**
 * @fileOverview FAQ generator flow.
 *
 * - generateFaq - A function that generates FAQs based on client inquiries.
 * - GenerateFaqInput - The input type for the generateFaq function.
 * - GenerateFaqOutput - The return type for the generateFaq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFaqInputSchema = z.object({
  clientInquiries: z
    .string()
    .describe(
      'A summary of common client inquiries and questions regarding SICLOX services.'
    ),
});
export type GenerateFaqInput = z.infer<typeof GenerateFaqInputSchema>;

const GenerateFaqOutputSchema = z.object({
  faqItems: z
    .array(
      z.object({
        question: z.string().describe('The frequently asked question.'),
        answer: z.string().describe('The answer to the frequently asked question.'),
      })
    )
    .describe('An array of frequently asked questions and their corresponding answers.'),
});
export type GenerateFaqOutput = z.infer<typeof GenerateFaqOutputSchema>;

export async function generateFaq(input: GenerateFaqInput): Promise<GenerateFaqOutput> {
  return generateFaqFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFaqPrompt',
  input: {schema: GenerateFaqInputSchema},
  output: {schema: GenerateFaqOutputSchema},
  prompt: `You are an expert FAQ generator for SICLOX Digital Services, a company specializing in security camera installation, computer and laptop repair, cleaning, and printer maintenance.

  Based on the following client inquiries, generate a list of frequently asked questions and their answers.

  Client Inquiries: {{{clientInquiries}}}

  Format the output as a JSON array of objects, where each object has a "question" and an "answer" field.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateFaqFlow = ai.defineFlow(
  {
    name: 'generateFaqFlow',
    inputSchema: GenerateFaqInputSchema,
    outputSchema: GenerateFaqOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
