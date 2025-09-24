
/**
 * @fileOverview A service for managing chat history in Firestore.
 *
 * - addChatMessage: Adds a message to a user's chat history subcollection.
 * - getChatHistory: Retrieves the chat history for a user.
 * - clearChatHistory: Clears the chat history for a user.
 * - ChatMessage: The type definition for a single chat message.
 */

import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';

export type ChatMessage = {
  sender: 'user' | 'ai';
  text: string;
  timestamp: Timestamp;
};

/**
 * Adds a chat message to the user's history in Firestore.
 * @param {object} params - The parameters for adding a message.
 * @param {string} params.userId - The ID of the user.
 * @param {ChatMessage['sender']} params.sender - The sender of the message ('user' or 'ai').
 * @param {string} params.text - The content of the message.
 */
export async function addChatMessage({
  userId,
  sender,
  text,
}: {
  userId: string;
  sender: ChatMessage['sender'];
  text: string;
}): Promise<void> {
  const messagesColRef = collection(db, 'users', userId, 'chatHistory');
  await addDoc(messagesColRef, {
    sender,
    text,
    timestamp: Timestamp.now(),
  });
}

/**
 * Retrieves the entire chat history for a specific user from Firestore.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<ChatMessage[]>} The chat history, sorted by timestamp.
 */
export async function getChatHistory(userId: string): Promise<ChatMessage[]> {
  const messagesColRef = collection(db, 'users', userId, 'chatHistory');
  const q = query(messagesColRef, orderBy('timestamp', 'asc'));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map(doc => doc.data() as ChatMessage);
}

/**
 * Clears the chat history for a specific user in Firestore.
 * @param {string} userId - The ID of the user.
 */
export async function clearChatHistory(userId: string): Promise<void> {
  const messagesColRef = collection(db, 'users', userId, 'chatHistory');
  const querySnapshot = await getDocs(messagesColRef);
  
  if (querySnapshot.empty) {
    return;
  }

  const batch = writeBatch(db);
  querySnapshot.docs.forEach(doc => {
    batch.delete(doc.ref);
  });

  await batch.commit();
}
