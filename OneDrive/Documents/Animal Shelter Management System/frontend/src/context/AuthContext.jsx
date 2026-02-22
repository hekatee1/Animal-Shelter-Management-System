import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { attachTokenInterceptor, clearInterceptors } from '../services/apiClient.js';

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({ user: null, token: null });

  useEffect(() => {
    attachTokenInterceptor(() => authState.token);
    return () => {
      clearInterceptors();
    };
  }, [authState.token]);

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

