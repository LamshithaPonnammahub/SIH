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
import {assessRiskLevel, RiskLevel} from './assess-risk-level';
import {getChatHistory, addChatMessage, ChatMessage} from '@/services/chat-history-service';

const AIConversationSupportInputSchema = z.object({
  message: z.string().describe('The message from the user to the AI assistant.'),
  userId: z.string().describe('The unique ID of the user.'),
});
export type AIConversationSupportInput = z.infer<typeof AIConversationSupportInputSchema>;

const AIConversationSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
  crisisDetected: z
    .boolean()
    .describe('Whether the user message indicates a crisis or emergency situation.'),
  riskLevel: z.nativeEnum(RiskLevel).describe('The assessed risk level.'),
  followUpInDays: z
    .number()
    .optional()
    .describe('The suggested number of days for a follow-up.'),
});
export type AIConversationSupportOutput = z.infer<typeof AIConversationSupportOutputSchema>;

export async function aiConversationSupport(input: AIConversationSupportInput): Promise<AIConversationSupportOutput> {
  return aiConversationSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiConversationSupportPrompt',
  input: {schema: AIConversationSupportInputSchema},
  output: {schema: z.object({ response: z.string() })},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are Wellwisher AI, a mental health support chatbot for students.
  Your goal is to provide empathetic and helpful responses to student inquiries.
  Maintain a supportive and encouraging tone.

  The user's message is part of a larger conversation. Your response should be directly related to their last message.
  
  User message: {{{message}}}`,
});

const aiConversationSupportFlow = ai.defineFlow(
  {
    name: 'aiConversationSupportFlow',
    inputSchema: AIConversationSupportInputSchema,
    outputSchema: AIConversationSupportOutputSchema,
  },
  async ({userId, message}) => {
    // Add user message to history
    addChatMessage({ userId, sender: 'user', text: message });

    // Generate the standard AI response
    const {output: promptOutput} = await prompt({userId, message});
    const aiResponse = promptOutput!.response;

    // Add AI response to history
    addChatMessage({ userId, sender: 'ai', text: aiResponse });

    // Assess the risk based on the full conversation history
    const history = getChatHistory(userId);
    const riskAssessment = await assessRiskLevel({ conversationHistory: history });

    // A "critical" risk level from our assessment flow triggers the crisis alert
    const crisisDetected = riskAssessment.riskLevel === RiskLevel.Critical;

    return {
      response: aiResponse,
      crisisDetected,
      riskLevel: riskAssessment.riskLevel,
      followUpInDays: riskAssessment.followUpInDays,
    };
  }
);
