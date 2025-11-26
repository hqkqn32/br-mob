import React, { createContext, useContext, useMemo, useState } from 'react';
import { authService } from '../services/api/auth.service';
import { User } from '../types/auth.types';
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<User | null>;  // ✅ boolean yerine User | null
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const checkAuth = async (): Promise<User | null> => {
  try {
    setLoading(true);
    console.log('🔍 checkAuth başladı');
    
    const authData = await authService.checkAuth();
    console.log('📦 authData:', authData);
    
    if (authData && authData.user) {
      setUser(authData.user);
      console.log('✅ User set edildi:', authData.user.email);
      return authData.user;  // 👈 user'ı return et
    }
    
    console.log('⚠️ Auth data bulunamadı');
    return null;  // 👈 null return et
  } catch (error) {
    console.error('❌ checkAuth hatası:', error);
    return null;  // 👈 null return et
  } finally {
    setLoading(false);
    console.log('🏁 checkAuth bitti');
  }
};

  // Login
  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const response = await authService.login({ email, password });
      setUser(response.user);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Signup
  const signup = async (data: any) => {
    try {
      setLoading(true);
      const response = await authService.signup(data);
      setUser(response.user);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
    } catch (error) {
      console.error('❌ Logout hatası:', error);
    }
  };

  // 👇 Value'yu memoize et
  const value = useMemo(
    () => ({ user, loading, login, signup, logout, checkAuth }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}