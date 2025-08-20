"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type User = {
  id: string;
  username: string;
  email: string;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('learnmate-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      // In a real app, you would make an API call to verify credentials
      // For this demo, we'll simulate a successful login if the email contains '@'
      
      if (!email.includes('@')) {
        throw new Error('Invalid email format');
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create user object (in a real app, this would come from your backend)
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        username: email.split('@')[0],
        email: email
      };
      
      // Store user in localStorage and state
      localStorage.setItem('learnmate-user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Signup function
  const signup = async (username: string, email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      // In a real app, you would make an API call to create a user
      // For this demo, we'll simulate a successful signup if inputs are valid
      
      if (!email.includes('@')) {
        throw new Error('Invalid email format');
      }
      
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create user object
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        username,
        email
      };
      
      // Store user in localStorage and state
      localStorage.setItem('learnmate-user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    // Clear user-specific data first while we still have the user ID
    if (user) {
      localStorage.removeItem(`studyBuddyChat-${user.id}`);
      localStorage.removeItem(`flashcards-${user.id}`);
      localStorage.removeItem(`chatHistory-${user.id}`);
      localStorage.removeItem(`learnai-dashboard-stats-${user.id}`);
    }
    
    // Then remove the user data and set state to null
    localStorage.removeItem('learnmate-user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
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
