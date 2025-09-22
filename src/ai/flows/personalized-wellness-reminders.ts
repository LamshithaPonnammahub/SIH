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
  mood: z.string().describe('The current mood of the student.'),
  recentActivity: z
    .string()
    .describe('A description of the students recent activity.'),
});
export type WellnessReminderInput = z.infer<typeof WellnessReminderInputSchema>;

const WellnessReminderOutputSchema = z.object({
  reminder: z.string().describe('A personalized wellness reminder for the student.'),
});
export type WellnessReminderOutput = z.infer<typeof WellnessReminderOutputSchema>;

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
  prompt: `You are a personalized wellness assistant. Generate a short, encouraging wellness reminder for the student based on their current mood, recent activity and name. 

Student Name: {{{studentName}}}
Current Mood: {{{mood}}}
Recent Activity: {{{recentActivity}}}

Reminder:`,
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
