'use server';

/**
 * @fileOverview A flow to provide simplified explanations of elements.
 *
 * - getSimplifiedExplanation - A function that explains an element in simple terms.
 * - SimplifiedExplanationInput - The input type for the getSimplifiedExplanation function.
 * - SimplifiedExplanationOutput - The return type for the getSimplifiedExplanation function.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const SimplifiedExplanationInputSchema = z.object({
  elementName: z.string().describe('O nome do elemento a ser explicado.'),
  elementHistory: z.string().describe('A história detalhada do elemento.'),
  bondingExamples: z.string().describe('Exemplos de ligações atômicas para o elemento.'),
});
export type SimplifiedExplanationInput = z.infer<typeof SimplifiedExplanationInputSchema>;

const SimplifiedExplanationOutputSchema = z.object({
  simplifiedExplanation: z
    .string()
    .describe('Uma explicação simplificada do elemento.'),
});
export type SimplifiedExplanationOutput = z.infer<typeof SimplifiedExplanationOutputSchema>;

export async function getSimplifiedExplanation(
  input: SimplifiedExplanationInput
): Promise<SimplifiedExplanationOutput> {
  return getSimplifiedExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simplifiedExplanationPrompt',
  input: {schema: SimplifiedExplanationInputSchema},
  output: {schema: SimplifiedExplanationOutputSchema},
  model: googleAI.model('gemini-pro'),
  prompt: `Você é um professor de ciências especialista em explicar conceitos complexos de química de forma simples.

  Seu objetivo é fornecer uma explicação simplificada de um elemento, tornando fácil para um leigo entender suas propriedades e usos.
  Use as informações fornecidas sobre a história do elemento e os exemplos de ligações para criar sua explicação.

  Nome do Elemento: {{{elementName}}}
  História do Elemento: {{{elementHistory}}}
  Exemplos de Ligações: {{{bondingExamples}}}

  Por favor, forneça uma explicação simplificada.
`,
});

const getSimplifiedExplanationFlow = ai.defineFlow(
  {
    name: 'getSimplifiedExplanationFlow',
    inputSchema: SimplifiedExplanationInputSchema,
    outputSchema: SimplifiedExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
