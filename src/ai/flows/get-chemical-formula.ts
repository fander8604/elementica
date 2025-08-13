'use server';

/**
 * @fileOverview A flow to get the chemical formula for a substance name.
 *
 * - getChemicalFormula - A function that gets the chemical formula for a given substance name.
 * - GetChemicalFormulaInput - The input type for the getChemicalFormula function.
 * - GetChemicalFormulaOutput - The return type for the getChemicalFormula function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetChemicalFormulaInputSchema = z.object({
  substanceName: z.string().describe('The name of the chemical substance.'),
});
export type GetChemicalFormulaInput = z.infer<typeof GetChemicalFormulaInputSchema>;

const GetChemicalFormulaOutputSchema = z.object({
    chemicalFormula: z.string().describe('The chemical formula for the substance. Should be in the correct format, e.g., H2O, C6H12O6.'),
});
export type GetChemicalFormulaOutput = z.infer<typeof GetChemicalFormulaOutputSchema>;

export async function getChemicalFormula(
  input: GetChemicalFormulaInput
): Promise<GetChemicalFormulaOutput> {
  return getChemicalFormulaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getChemicalFormulaPrompt',
  input: {schema: GetChemicalFormulaInputSchema},
  output: {schema: GetChemicalFormulaOutputSchema},
  model: 'googleai/gemini-2.0-flash-preview',
  prompt: `You are an expert chemist. Your task is to provide the correct chemical formula for a given substance name.

  Substance Name: {{{substanceName}}}
  
  Provide only the chemical formula. For example, for "Water", the output should be "H2O".
`,
});

const getChemicalFormulaFlow = ai.defineFlow(
  {
    name: 'getChemicalFormulaFlow',
    inputSchema: GetChemicalFormulaInputSchema,
    outputSchema: GetChemicalFormulaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
