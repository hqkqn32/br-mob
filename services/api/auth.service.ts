import { AuthResponse, LoginRequest, SignupRequest } from '@/types/auth.types';
import { authStorage } from '../storage/authStorage';
import { apiClient } from './client';

export const authService = {
  // Login
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    try {
      console.log('🔵 authService.login çağrıldı');
      
      const response = await apiClient.post<AuthResponse>('/api/login', data);
      
      // Token ve user bilgilerini kaydet
      await authStorage.saveToken(response.data.access_token);
      await authStorage.saveUser(response.data.user);
      
      console.log('✅ Login başarılı');
      return response.data;
    } catch (error: any) {
      console.error('❌ Login hatası:', error.response?.data || error.message);
      throw error;
    }
  },

  // Signup
  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    try {
      console.log('🔵 authService.signup çağrıldı');
      
      const response = await apiClient.post<AuthResponse>('/api/signup', data);
      
      // Token ve user bilgilerini kaydet
      await authStorage.saveToken(response.data.access_token);
      await authStorage.saveUser(response.data.user);
      
      console.log('✅ Signup başarılı');
      return response.data;
    } catch (error: any) {
      console.error('❌ Signup hatası:', error.response?.data || error.message);
      throw error;
    }
  },

  // Logout
  logout: async (): Promise<void> => {
    try {
      console.log('🔵 authService.logout çağrıldı');
      
      // Storage'dan temizle
      await authStorage.clearAll();
      
      console.log('✅ Logout başarılı');
    } catch (error) {
      console.error('❌ Logout hatası:', error);
      throw error;
    }
  },

  // Token ile kullanıcı bilgilerini kontrol et (Auto-login)
 // Token ile kullanıcı bilgilerini kontrol et (Auto-login)
checkAuth: async (): Promise<AuthResponse | null> => {
  try {
    const token = await authStorage.getToken();
    
    if (!token) {
      console.log('⚠️ Token bulunamadı');
      return null;
    }
    
    // Token'ı header'a ekle
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    console.log('🔍 Backend\'e /api/me isteği atılıyor...');
    
    // 👇 BACKEND'E SOR (Token geçerli mi?)
    const response = await apiClient.get('/api/me');
    
    console.log('✅ Token geçerli, user bilgisi alındı');
    
    // User bilgilerini güncelle
    await authStorage.saveUser(response.data);
    
    return {
      access_token: token,
      token_type: 'bearer',
      user: response.data,
    };
  } catch (error: any) {
    console.error('❌ checkAuth hatası:', error.response?.status || error.message);
    
    // Token geçersiz, storage'ı temizle
    if (error.response?.status === 401) {
      console.log('🗑️ Token geçersiz, storage temizleniyor...');
      await authStorage.clearAll();
    }
    
    return null;
  }
},
};