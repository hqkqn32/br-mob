import { LoginRequest, SignupRequest, User } from '@/types/auth.types';
import { useState } from 'react';
import { authService } from '../services/api/auth.service';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Login
  const login = async (data: LoginRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.login(data);
      setUser(response.user);
      
      console.log('✅ useAuth: Login başarılı');
      return response;
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || err.message || 'Login başarısız';
      setError(errorMessage);
      console.error('❌ useAuth: Login hatası', errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Signup
  const signup = async (data: SignupRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.signup(data);
      setUser(response.user);
      
      console.log('✅ useAuth: Signup başarılı');
      return response;
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || err.message || 'Kayıt başarısız';
      setError(errorMessage);
      console.error('❌ useAuth: Signup hatası', errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    try {
      setLoading(true);
      await authService.logout();
      setUser(null);
      console.log('✅ useAuth: Logout başarılı');
    } catch (err: any) {
      console.error('❌ useAuth: Logout hatası', err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-login check
  const checkAuth = async () => {
    try {
      setLoading(true);
      const authData = await authService.checkAuth();
      
      if (authData) {
        setUser(authData.user);
        console.log('✅ useAuth: Auto-login başarılı');
        return true;
      }
      
      return false;
    } catch (err) {
      console.error('❌ useAuth: checkAuth hatası', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    checkAuth,
  };
};