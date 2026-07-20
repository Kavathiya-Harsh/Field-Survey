import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';

interface AuthContextType {
  signIn: () => void;
  signOut: () => void;
  isAuthenticated: boolean;
  isReady: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

function useProtectedRoute(isAuthenticated: boolean, isReady: boolean) {
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;
    const inAuthGroup = segments[0] === 'auth';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/auth/login');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(drawer)/(tabs)');
    }
  }, [isAuthenticated, isReady, segments]);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default true for demo purposes
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate loading state
    setTimeout(() => {
      setIsReady(true);
    }, 500);
  }, []);

  useProtectedRoute(isAuthenticated, isReady);

  return (
    <AuthContext.Provider
      value={{
        signIn: () => setIsAuthenticated(true),
        signOut: () => setIsAuthenticated(false),
        isAuthenticated,
        isReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
