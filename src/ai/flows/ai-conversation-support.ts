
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
import {getChatHistory, ChatMessage} from '@/services/chat-history-service';
import { Timestamp } from 'firebase/firestore';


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
  input: {schema: z.object({ 
    message: z.string(),
    history: z.array(z.object({
      sender: z.string(),
      text: z.string(),
    })),
  })},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are Wellwisher AI, a mental health support chatbot for students.
  Your goal is to provide empathetic and helpful responses to student inquiries.
  Maintain a supportive and encouraging tone.

  The user's message is part of a larger conversation. Your response should be directly related to their last message, taking the history into account.

  Chat History:
  {{#each history}}
  {{this.sender}}: {{this.text}}
  {{/each}}
  
  New user message: {{{message}}}`,
});

const aiConversationSupportFlow = ai.defineFlow(
  {
    name: 'aiConversationSupportFlow',
    inputSchema: AIConversationSupportInputSchema,
    outputSchema: AIConversationSupportOutputSchema,
  },
  async ({userId, message}) => {
    // Get chat history
    const history = await getChatHistory(userId);
    const formattedHistory = history.map(h => ({
        sender: h.sender,
        text: h.text
    }));

    // Generate the standard AI response
    const {text: aiResponse} = await prompt({message, history: formattedHistory});

    return {
      response: aiResponse,
    };
  }
);
