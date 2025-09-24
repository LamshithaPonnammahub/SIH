
"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';

type User = {
  name: string;
  email: string;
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
    try {
      const storedUser = localStorage.getItem('welltrack-user');
      const storedOnboarding = localStorage.getItem('welltrack-onboarding');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
      if (storedOnboarding) {
        setOnboardingComplete(JSON.parse(storedOnboarding));
      }
    } catch (error) {
      console.error("Failed to parse auth data from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (userData: User) => {
    localStorage.setItem('welltrack-user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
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
