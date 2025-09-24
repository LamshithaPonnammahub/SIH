
"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { createUserProfile, getUserProfile } from '@/services/user-service';

type User = {
  name: string;
  email: string; // Using email as a stable unique ID
};

export type AuthContextType = {
  isAuthenticated: boolean;
  onboardingComplete: boolean;
  user: User | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
  completeOnboarding: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const storedUser = localStorage.getItem('welltrack-user');
        if (storedUser) {
          const parsedUser: User = JSON.parse(storedUser);
          setUser(parsedUser);
          setIsAuthenticated(true);

          try {
            // Check onboarding status from Firestore
            const userProfile = await getUserProfile(parsedUser.email);
            if (userProfile?.major) { // 'major' is a good indicator of a completed profile
              setOnboardingComplete(true);
              localStorage.setItem('welltrack-onboarding', JSON.stringify(true));
            }
          } catch (firestoreError) {
            console.warn("Could not connect to Firestore to check onboarding status. Assuming not complete.", firestoreError);
            setOnboardingComplete(false);
          }
        }
      } catch (error) {
        console.error("Failed to parse auth data", error);
        // Clear potentially corrupted data
        localStorage.removeItem('welltrack-user');
        localStorage.removeItem('welltrack-onboarding');
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (userData: User) => {
    // Use email as the UID for simplicity in this demo
    const uid = userData.email;
    
    try {
      // Check if user profile exists in Firestore
      let userProfile = await getUserProfile(uid);
      if (!userProfile) {
        // If not, create a new profile
        await createUserProfile(uid, { email: userData.email, name: userData.name });
      }
    } catch (firestoreError) {
      console.warn("Could not connect to Firestore to create/check user profile.", firestoreError);
    }

    localStorage.setItem('welltrack-user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
    
    // Reset onboarding state on new login
    setOnboardingComplete(false);
    localStorage.removeItem('welltrack-onboarding');
  };

  const logout = () => {
    localStorage.removeItem('welltrack-user');
    localStorage.removeItem('welltrack-onboarding');
    setUser(null);
    setIsAuthenticated(false);
    setOnboardingComplete(false);
  };

  const completeOnboarding = () => {
    localStorage.setItem('welltrack-onboarding', JSON.stringify(true));
    setOnboardingComplete(true);
  };

  const value: AuthContextType = {
    isAuthenticated,
    onboardingComplete,
    user,
    loading,
    login,
    logout,
    completeOnboarding,
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
