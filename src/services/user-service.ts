
/**
 * @fileOverview A service for managing user profiles in Firestore.
 *
 * - createUserProfile: Creates a new user document in Firestore.
 * - getUserProfile: Retrieves a user profile from Firestore.
 * - updateUserProfile: Updates an existing user profile in Firestore.
 */

import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp, Timestamp } from 'firebase/firestore';

export type UserProfile = {
  uid: string;
  email: string;
  name: string;
  createdAt: Timestamp;
  major?: string;
  yearOfStudy?: string;
  livingSituation?: string;
  mainGoals?: string[];
  dateOfBirth?: Date;
  supportNetwork?: string;
  emergencyContactName?: string;
  emergencyContactRelationship?: string;
  emergencyContactPhone?: string;
  enableFingerprint?: boolean;
};

/**
 * Creates a new user profile document in Firestore.
 * @param uid - The user's unique ID from Firebase Auth.
 * @param data - The user's basic information (email, name).
 */
export async function createUserProfile(uid: string, data: { email: string; name: string }): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const newUserProfile: Omit<UserProfile, 'uid'> = {
    ...data,
    createdAt: serverTimestamp() as Timestamp,
  };
  await setDoc(userRef, newUserProfile);
}

/**
 * Retrieves a user's profile from Firestore.
 * @param uid - The user's unique ID.
 * @returns The user profile object or null if not found.
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data();
    // Convert Firestore Timestamps to Date objects
    const profile: UserProfile = {
        uid,
        ...data,
        createdAt: (data.createdAt as Timestamp)?.toDate(),
        dateOfBirth: (data.dateOfBirth as Timestamp)?.toDate(),
    } as UserProfile;
    return profile;
  } else {
    return null;
  }
}

/**
 * Updates a user's profile in Firestore.
 * @param uid - The user's unique ID.
 * @param data - The data to update.
 */
export async function updateUserProfile(uid: string, data: Partial<Omit<UserProfile, 'uid' | 'createdAt'>>): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, data);
}
