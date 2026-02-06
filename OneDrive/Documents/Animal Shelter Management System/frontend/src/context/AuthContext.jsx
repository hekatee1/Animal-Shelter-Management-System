import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { attachTokenInterceptor, clearInterceptors } from '../services/apiClient.js';

const STORAGE_KEY = 'animal-welfare-auth';

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => {
    if (typeof window === 'undefined') {
      return { user: null, token: null };
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to parse auth storage', error);
    }
    return { user: null, token: null };
  });

  useEffect(() => {
    attachTokenInterceptor(() => authState.token);
    return () => {
      clearInterceptors();
    };
  }, [authState.token]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(authState));
    }
  }, [authState]);

  const login = (user, token) => {
    setAuthState({ user, token });
  };

  const logout = () => {
    setAuthState({ user: null, token: null });
  };

  const value = useMemo(
    () => ({
      ...authState,
      isAuthenticated: Boolean(authState.token),
      login,
      logout,
    }),
    [authState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);

