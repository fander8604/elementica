'use server';

/**
 * @fileOverview A flow to provide simplified explanations of elements for 12-year-olds.
 *
 * - explainElementLikeImTwelve - A function that explains an element in simple terms.
 * - ExplainElementLikeImTwelveInput - The input type for the explainElementLikeImTwelve function.
 * - ExplainElementLikeImTwelveOutput - The return type for the explainElementLikeImTwelve function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainElementLikeImTwelveInputSchema = z.object({
  elementName: z.string().describe('O nome do elemento a ser explicado.'),
  elementHistory: z.string().describe('A história detalhada do elemento.'),
  bondingExamples: z.string().describe('Exemplos de ligações atômicas para o elemento.'),
});
export type ExplainElementLikeImTwelveInput = z.infer<typeof ExplainElementLikeImTwelveInputSchema>;

const ExplainElementLikeImTwelveOutputSchema = z.object({
  simplifiedExplanation: z
    .string()
    .describe('Uma explicação simplificada do elemento, adaptada para uma criança de 12 anos.'),
});
export type ExplainElementLikeImTwelveOutput = z.infer<typeof ExplainElementLikeImTwelveOutputSchema>;

export async function explainElementLikeImTwelve(
  input: ExplainElementLikeImTwelveInput
): Promise<ExplainElementLikeImTwelveOutput> {
  return explainElementLikeImTwelveFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainElementLikeImTwelvePrompt',
  input: {schema: ExplainElementLikeImTwelveInputSchema},
  output: {schema: ExplainElementLikeImTwelveOutputSchema},
  prompt: `Você é um professor de ciências especialista em explicar conceitos complexos de química para alunos de 12 anos.

  Seu objetivo é fornecer uma explicação simplificada de um elemento, tornando fácil para um jovem estudante entender suas propriedades e usos.
  Use as informações fornecidas sobre a história do elemento e os exemplos de ligações para criar sua explicação.

  Nome do Elemento: {{{elementName}}}
  História do Elemento: {{{elementHistory}}}
  Exemplos de Ligações: {{{bondingExamples}}}

  Por favor, forneça uma explicação simplificada adaptada para uma criança de 12 anos.
`,
});

const explainElementLikeImTwelveFlow = ai.defineFlow(
  {
    name: 'explainElementLikeImTwelveFlow',
    inputSchema: ExplainElementLikeImTwelveInputSchema,
    outputSchema: ExplainElementLikeImTwelveOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
