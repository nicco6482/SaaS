import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const demoUser = {
  name: 'Nicolas Noel',
  role: 'Consultor Principal',
  email: 'nicolas@consultorianoel.com',
  org: 'Consultoría Noel'
};

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const value = useMemo(
    () => ({
      isAuthenticated,
      user: demoUser,
      login: () => setIsAuthenticated(true),
      logout: () => setIsAuthenticated(false)
    }),
    [isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
