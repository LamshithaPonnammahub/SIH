
'use server';
/**
 * @fileOverview Personalized wellness reminders flow using Genkit.
 *
 * - generateWellnessReminder - A function that generates a personalized wellness reminder.
 * - WellnessReminderInput - The input type for the generateWellnessReminder function.
 * - WellnessReminderOutput - The return type for the generateWellnessReminder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WellnessReminderInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
});
export type WellnessReminderInput = z.infer<typeof WellnessReminderInputSchema>;

const WellnessReminderOutputSchema = z.object({
  reminder: z
    .string()
    .describe('A personalized wellness reminder for the student.'),
});
export type WellnessReminderOutput = z.infer<
  typeof WellnessReminderOutputSchema
>;

export async function generateWellnessReminder(
  input: WellnessReminderInput
): Promise<WellnessReminderOutput> {
  return generateWellnessReminderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wellnessReminderPrompt',
  input: {schema: WellnessReminderInputSchema},
  output: {schema: WellnessReminderOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are a personalized wellness assistant. Your goal is to generate a unique, short, and encouraging motivational thought for a student.

Address the student by their name: {{{studentName}}}.

Generate a random, uplifting, and thoughtful message. The message should be concise and easy to read. Avoid generic advice. Instead, focus on themes of self-compassion, mindfulness, resilience, and personal growth.

Here are some examples of the tone and style, but do not repeat them:
- "Hey {{{studentName}}}, remember that progress isn't always linear. Be proud of how far you've come today."
- "Hi {{{studentName}}}, just a thought: Your worth isn't measured by your productivity. It's okay to just be."
- "{{{studentName}}}, you're navigating a busy time. Don't forget to pause and take a single, deep breath. You've got this."

Now, generate a new, random motivational thought for {{{studentName}}}.`,
});

const generateWellnessReminderFlow = ai.defineFlow(
  {
    name: 'generateWellnessReminderFlow',
    inputSchema: WellnessReminderInputSchema,
    outputSchema: WellnessReminderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
