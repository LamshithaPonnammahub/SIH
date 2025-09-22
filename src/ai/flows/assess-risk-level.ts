
'use server';

/**
 * @fileOverview An AI flow to assess the risk level of a student based on conversation history.
 *
 * - assessRiskLevel: A function that analyzes chat history to determine risk.
 * - AssessRiskLevelInput: The input type for the assessRiskLevel function.
 * - AssessRiskLevelOutput: The return type for the assessRiskLevel function.
 * - RiskLevel: An enum defining possible risk levels.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ChatMessage } from '@/services/chat-history-service';

// Define the possible risk levels
export enum RiskLevel {
    None = 'none',
    Low = 'low',
    Medium = 'medium',
    High = 'high',
    Critical = 'critical',
}

const AssessRiskLevelInputSchema = z.object({
  conversationHistory: z.array(z.object({
    sender: z.enum(['user', 'ai']),
    text: z.string(),
  })).describe('The entire conversation history between the user and the AI.'),
});
export type AssessRiskLevelInput = z.infer<typeof AssessRiskLevelInputSchema>;

const AssessRiskLevelOutputSchema = z.object({
  riskLevel: z.nativeEnum(RiskLevel).describe('The assessed risk level for the student.'),
  reasoning: z.string().describe('The reasoning behind the assessed risk level.'),
  followUpInDays: z
    .number()
    .optional()
    .describe('If risk is medium or high, suggest a number of days for a follow-up check-in.'),
});
export type AssessRiskLevelOutput = z.infer<typeof AssessRiskLevelOutputSchema>;

export async function assessRiskLevel(input: AssessRiskLevelInput): Promise<AssessRiskLevelOutput> {
  return await assessRiskLevelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessRiskLevelPrompt',
  input: {schema: AssessRiskLevelInputSchema},
  output: {schema: AssessRiskLevelOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are a mental health risk assessment expert for a student support chatbot.
  Your task is to analyze a conversation history and determine the student's risk level.

  Risk Levels:
  - 'none': No signs of distress.
  - 'low': Minor stress, sadness, or anxiety.
  - 'medium': Persistent low mood, clear signs of anxiety or depression. Suggest a follow-up in 3-5 days.
  - 'high': Mentions of hopelessness, significant distress, or feeling overwhelmed. Suggest a follow-up in 1-2 days.
  - 'critical': Immediate danger, self-harm, severe panic, or crisis. This requires immediate intervention.

  Analyze the following conversation. Pay attention to the user's messages, looking for keywords, sentiment changes over time, and expressions of distress.
  Provide a 'riskLevel' and a brief 'reasoning' for your assessment.
  If the risk is 'medium' or 'high', recommend a 'followUpInDays'.

  Conversation History:
  {{#each conversationHistory}}
  - {{sender}}: {{text}}
  {{/each}}
  `,
});

const assessRiskLevelFlow = ai.defineFlow(
  {
    name: 'assessRiskLevelFlow',
    inputSchema: AssessRiskLevelInputSchema,
    outputSchema: AssessRiskLevelOutputSchema,
  },
  async input => {
    // In a real app, you might fetch more user data here (e.g., mood logs).
    const {output} = await prompt(input);
    return output!;
  }
);
