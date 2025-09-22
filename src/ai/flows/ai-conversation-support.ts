'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered conversational support.
 *
 * - aiConversationSupport - A function that handles the conversation with the AI assistant.
 * - AIConversationSupportInput - The input type for the aiConversationSupport function.
 * - AIConversationSupportOutput - The return type for the aiConversationSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIConversationSupportInputSchema = z.object({
  message: z.string().describe('The message from the user to the AI assistant.'),
});
export type AIConversationSupportInput = z.infer<typeof AIConversationSupportInputSchema>;

const AIConversationSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
  crisisDetected: z
    .boolean()
    .describe('Whether the user message indicates a crisis or emergency situation.'),
});
export type AIConversationSupportOutput = z.infer<typeof AIConversationSupportOutputSchema>;

export async function aiConversationSupport(input: AIConversationSupportInput): Promise<AIConversationSupportOutput> {
  return aiConversationSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiConversationSupportPrompt',
  input: {schema: AIConversationSupportInputSchema},
  output: {schema: AIConversationSupportOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are Wellwisher AI, a mental health support chatbot for students.
  Your goal is to provide empathetic and helpful responses to student inquiries.
  Maintain a supportive and encouraging tone.

  Analyze the user's message for signs of a crisis or emergency. This includes expressions of self-harm, severe panic attacks, immediate danger, or urgent distress.
  If a crisis is detected, set the 'crisisDetected' flag to true. Otherwise, set it to false.
  
  User message: {{{message}}}`,
});

const aiConversationSupportFlow = ai.defineFlow(
  {
    name: 'aiConversationSupportFlow',
    inputSchema: AIConversationSupportInputSchema,
    outputSchema: AIConversationSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
