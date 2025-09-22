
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
import {getChatHistory, addChatMessage, ChatMessage} from '@/services/chat-history-service';

const AIConversationSupportInputSchema = z.object({
  message: z.string().describe('The message from the user to the AI assistant.'),
  userId: z.string().describe('The unique ID of the user.'),
});
export type AIConversationSupportInput = z.infer<typeof AIConversationSupportInputSchema>;

const AIConversationSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
});
export type AIConversationSupportOutput = z.infer<typeof AIConversationSupportOutputSchema>;

export async function aiConversationSupport(input: AIConversationSupportInput): Promise<AIConversationSupportOutput> {
  return aiConversationSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiConversationSupportPrompt',
  input: {schema: z.object({ message: z.string() })},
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
    const {text: aiResponse} = await ai.generate({prompt, input: {message}});

    // Add AI response to history
    addChatMessage({ userId, sender: 'ai', text: aiResponse });

    return {
      response: aiResponse,
    };
  }
);
