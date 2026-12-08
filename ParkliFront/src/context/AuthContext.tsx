import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AxiosInstance } from 'axios';
import api from '../lib/axiosClient';
import { useToast } from './ToastContext';
import { useFullScreenLoading } from './useFullScreenLoading';

// 1. Define Data Models
export interface User {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

interface AuthResponse {
  accessToken: string;
  user: User;
}

interface LoginResponse {
  success?: boolean;
  data?: {
    token?: string;
    accessToken?: string;
    user?: User;
    payload?: User;
  };
  token?: string;
  accessToken?: string;
  user?: User;
  payload?: User;
  error?: string | { message?: string };
}

export interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// 2. Define Context Shape
interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  signup: (data: SignupData) => Promise<User>;
  setSession: (user: User, token: string) => void;
  logout: () => Promise<void>;
  api: AxiosInstance;
}

// 3. Create Context with initial null value
const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  useFullScreenLoading(loading);

  // The shared client reads the token from localStorage on every request.
  const setToken = (value: string | null): void => {
    if (value) {
      localStorage.setItem('authToken', value);
    } else {
      localStorage.removeItem('authToken');
    }
    setTokenState(value);
  };

  // Check silent auth on initial load
  useEffect(() => {
    const checkAuth = async (): Promise<void> => {
      try {
        const { data } = await api.get<AuthResponse>('/api/auth/refresh', {
          withCredentials: true,
        });
        setToken(data.accessToken);
        setUser(data.user);
      } catch (err) {
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const setSession = (newUser: User, newToken: string): void => {
    setToken(newToken);
    setUser(newUser);
  };

  const authenticate = async (
    url: string,
    body: object,
    failureMessage: string,
    successMessage: string
  ): Promise<User> => {
    const { data: response } = await api.post<LoginResponse>(url, body, {
      withCredentials: true,
    });
    const session = response.data ?? response;
    const sessionToken = session.token ?? session.accessToken;
    const sessionUser = session.user ?? session.payload;

    if (response.success === false || !sessionToken || !sessionUser) {
      throw new Error(
        typeof response.error === 'string'
          ? response.error
          : response.error?.message || failureMessage
      );
    }

    setSession(sessionUser, sessionToken);
    showToast(successMessage, 'success');
    return sessionUser;
  };

  const login = (email: string, password: string): Promise<User> =>
    authenticate(
      '/api/users/login',
      { email, password },
      'Login failed. Please try again.',
      'Successfully logged in.'
    );

  const signup = (data: SignupData): Promise<User> =>
    authenticate(
      '/api/users/addUser',
      data,
      'Signup failed. Please try again.',
      'Successfully signed up.'
    );

  // Logout Handler
  const logout = async (): Promise<void> => {
    let serverLogoutFailed = false;
    try {
      await api.post('/api/auth/logout', null, { withCredentials: true });
    } catch (error) {
      serverLogoutFailed = true;
      console.error('Server logout failed', error);
    } finally {
      setToken(null);
      setUser(null);
    }
  
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, signup, setSession, logout, api }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Custom Hook with non-null assertion handling
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};