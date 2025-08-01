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
  elementName: z.string().describe('The name of the element to explain.'),
  elementHistory: z.string().describe('The detailed history of the element.'),
  bondingExamples: z.string().describe('Examples of atomic bonding for the element.'),
});
export type ExplainElementLikeImTwelveInput = z.infer<typeof ExplainElementLikeImTwelveInputSchema>;

const ExplainElementLikeImTwelveOutputSchema = z.object({
  simplifiedExplanation: z
    .string()
    .describe('A simplified explanation of the element tailored for a 12-year-old.'),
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
  prompt: `You are an expert science teacher specializing in explaining complex chemistry concepts to 12-year-old students.

  Your goal is to provide a simplified explanation of an element, making it easy for a young student to understand its properties and uses.
  Use the provided information about the element's history and bonding examples to create your explanation.

  Element Name: {{{elementName}}}
  Element History: {{{elementHistory}}}
  Bonding Examples: {{{bondingExamples}}}

  Please provide a simplified explanation tailored for a 12-year-old.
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
