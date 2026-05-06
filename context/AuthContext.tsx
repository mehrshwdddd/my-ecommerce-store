'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'ecommerce-auth';

const getInitialAuth = (): { user: User | null; isLoading: boolean } => {
  if (typeof window === 'undefined') return { user: null, isLoading: true };
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return { user: stored ? JSON.parse(stored) : null, isLoading: false };
  } catch {
    return { user: null, isLoading: false };
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const initialState = getInitialAuth();
  const [user, setUser] = useState<User | null>(initialState.user);
  const [isLoading, setIsLoading] = useState(initialState.isLoading);

  const login = useCallback(async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simple validation - in production, this would be a real API call
    if (email && password.length >= 6) {
      const userData: User = {
        email,
        name: email.split('@')[0],
      };
      setUser(userData);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
    } else {
      throw new Error('Invalid credentials');
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
