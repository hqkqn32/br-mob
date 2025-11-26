import { apiClient } from './client';

export const testService = {
  // /fc endpoint'ine GET isteği
  getFc: async () => {
    try {
      console.log('🔵 testService.getFc çağrıldı');
      console.log('🔵 apiClient:', apiClient); // Debug için
      
      const response = await apiClient.get('/fc');
      return response.data;
    } catch (error) {
      console.error('testService.getFc hatası:', error);
      throw error;
    }
  },
};