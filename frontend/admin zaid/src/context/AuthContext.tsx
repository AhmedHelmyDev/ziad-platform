import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { API_BASE_URL } from '../config';

interface AuthContextType {
  token: string | null;
  user: { id: string; email: string; role: string } | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  simulateLogin: (username: string, role: string) => void; // New function
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [user, setUser] = useState<{ id: string; email: string; role: string } | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

  useEffect(() => {
    if (token) {
      setUser({ id: 'admin-id', email: 'admin@example.com', role: 'admin' }); // Placeholder
      setIsLoggedIn(true);
    } else {
      setUser(null);
      setIsLoggedIn(false);
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data.user);
    setIsLoggedIn(true);
  };

  const simulateLogin = (username: string, role: string) => {
    // For demonstration, we'll create a dummy token and user
    const dummyToken = `dummy-token-${username}-${Date.now()}`;
    localStorage.setItem('token', dummyToken);
    setToken(dummyToken);
    setUser({ id: `${username}-id`, email: `${username}@example.com`, role: role });
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ token, user, isLoggedIn, login, simulateLogin, logout }}>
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
