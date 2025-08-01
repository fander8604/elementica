'use server';

/**
 * @fileOverview A flow to generate a 2D diagram of a chemical structure.
 *
 * - getChemicalDiagram - A function that generates a 2D diagram for a given chemical formula.
 * - GetChemicalDiagramInput - The input type for the getChemicalDiagram function.
 * - GetChemicalDiagramOutput - The return type for the getChemicalDiagram function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetChemicalDiagramInputSchema = z.object({
  substanceName: z.string().describe('The name of the chemical substance.'),
  chemicalFormula: z.string().describe('The chemical formula of the molecule.'),
});
export type GetChemicalDiagramInput = z.infer<typeof GetChemicalDiagramInputSchema>;

const GetChemicalDiagramOutputSchema = z.object({
  diagramDataUri: z
    .string()
    .describe(
      "A 2D diagram of the chemical structure, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:image/png;base64,<encoded_data>'."
    ),
});
export type GetChemicalDiagramOutput = z.infer<typeof GetChemicalDiagramOutputSchema>;


export async function getChemicalDiagram(input: GetChemicalDiagramInput): Promise<GetChemicalDiagramOutput> {
  return getChemicalDiagramFlow(input);
}


const getChemicalDiagramFlow = ai.defineFlow(
  {
    name: 'getChemicalDiagramFlow',
    inputSchema: GetChemicalDiagramInputSchema,
    outputSchema: GetChemicalDiagramOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: `Generate a simple, clean, 2D chemical structure diagram of the molecule for the substance named '${input.substanceName}' which corresponds to the formula ${input.chemicalFormula}. The background should be white, and the diagram should be black.`,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!media?.url) {
      throw new Error('Failed to generate chemical diagram.');
    }
    
    return {
        diagramDataUri: media.url,
    };
  }
);
