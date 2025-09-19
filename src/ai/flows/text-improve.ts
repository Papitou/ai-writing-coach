// src/ai/flows/text-improve.ts
'use server';

/**
 * @fileOverview Implements the text improvement flow.
 *
 * Exports:
 * - `improveText` - An async function that takes text as input and returns improved text.
 * - `ImproveTextInput` - The input type for the improveText function.
 * - `ImproveTextOutput` - The output type for the improveText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveTextInputSchema = z.object({
  text: z.string().describe('The text to be improved.'),
});

export type ImproveTextInput = z.infer<typeof ImproveTextInputSchema>;

const ImproveTextOutputSchema = z.object({
  improvedText: z.string().describe('The improved text.'),
});

export type ImproveTextOutput = z.infer<typeof ImproveTextOutputSchema>;

export async function improveText(input: ImproveTextInput): Promise<ImproveTextOutput> {
  return improveTextFlow(input);
}

const improveTextPrompt = ai.definePrompt({
  name: 'improveTextPrompt',
  input: {schema: ImproveTextInputSchema},
  output: {schema: ImproveTextOutputSchema},
  prompt: `Improve the following text by correcting grammar, improving style, and suggesting vocabulary enhancements:

{{{text}}}`,
});

const improveTextFlow = ai.defineFlow(
  {
    name: 'improveTextFlow',
    inputSchema: ImproveTextInputSchema,
    outputSchema: ImproveTextOutputSchema,
  },
  async input => {
    const {output} = await improveTextPrompt(input);
    return output!;
  }
);
