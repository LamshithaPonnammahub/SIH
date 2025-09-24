
// src/ai/flows/generate-affirmations.ts
'use server';

/**
 * @fileOverview A flow to generate personalized affirmations for students based on their chat input.
 *
 * - generateAffirmation - A function that generates an affirmation.
 * - GenerateAffirmationInput - The input type for the generateAffirmation function.
 * - GenerateAffirmationOutput - The return type for the generateAffirmation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAffirmationInputSchema = z.object({
  userInput: z
    .string()
    .describe(
      'The user input from the chat, which will be analyzed to determine if an affirmation is needed.'
    ),
});
export type GenerateAffirmationInput = z.infer<typeof GenerateAffirmationInputSchema>;

const GenerateAffirmationOutputSchema = z.object({
  affirmation: z
    .string()
    .describe('A personalized affirmation to improve the user’s mood.'),
});
export type GenerateAffirmationOutput = z.infer<typeof GenerateAffirmationOutputSchema>;

export async function generateAffirmation(input: GenerateAffirmationInput): Promise<GenerateAffirmationOutput> {
  return generateAffirmationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAffirmationPrompt',
  input: {schema: GenerateAffirmationInputSchema},
  output: {schema: GenerateAffirmationOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are a compassionate AI assistant designed to provide personalized affirmations to students based on their needs.

  Analyze the following user input:
  {{{userInput}}}

  If the user expresses feelings of sadness, anxiety, stress, or self-doubt, generate a brief, encouraging affirmation that addresses their specific concerns.
  If the user input does not indicate a need for affirmation, respond with an empty string.

  Ensure the affirmation is positive, supportive, and tailored to the user's situation.
  `,
});

const generateAffirmationFlow = ai.defineFlow(
  {
    name: 'generateAffirmationFlow',
    inputSchema: GenerateAffirmationInputSchema,
    outputSchema: GenerateAffirmationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
