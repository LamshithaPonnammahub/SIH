
/**
 * @fileOverview A service for managing chat history.
 *
 * This is a mock implementation that stores chat history in memory.
 * In a real-world application, this would be replaced with a proper database
 * like Firestore, PostgreSQL, etc.
 *
 * - addChatMessage: Adds a message to a user's chat history.
 * - getChatHistory: Retrieves the chat history for a user.
 * - clearChatHistory: Clears the chat history for a user.
 * - ChatMessage: The type definition for a single chat message.
 */

export type ChatMessage = {
  sender: 'user' | 'ai';
  text: string;
  timestamp?: number;
};

type ChatHistory = {
  [userId: string]: ChatMessage[];
};

// In-memory store for chat histories. User ID is the key.
const chatHistories: ChatHistory = {};

/**
 * Adds a chat message to the user's history.
 * @param {object} params - The parameters for adding a message.
 * @param {string} params.userId - The ID of the user.
 * @param {ChatMessage['sender']} params.sender - The sender of the message ('user' or 'ai').
 * @param {string} params.text - The content of the message.
 */
export function addChatMessage({
  userId,
  sender,
  text,
}: {
  userId: string;
  sender: ChatMessage['sender'];
  text: string;
}): void {
  if (!chatHistories[userId]) {
    chatHistories[userId] = [];
  }
  chatHistories[userId].push({
    sender,
    text,
    timestamp: Date.now(),
  });
}

/**
 * Retrieves the entire chat history for a specific user.
 * @param {string} userId - The ID of the user.
 * @returns {ChatMessage[]} The chat history, or an empty array if none exists.
 */
export function getChatHistory(userId: string): ChatMessage[] {
  return chatHistories[userId] || [];
}

/**
 * Clears the chat history for a specific user.
 * @param {string} userId - The ID of the user.
 */
export function clearChatHistory(userId: string): void {
  if (chatHistories[userId]) {
    chatHistories[userId] = [];
  }
}
