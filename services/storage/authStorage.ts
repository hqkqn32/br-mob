import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@auth_token';
const USER_KEY = '@auth_user';

export const authStorage = {
  // Token kaydet
  saveToken: async (token: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, token);
      console.log('✅ Token kaydedildi');
    } catch (error) {
      console.error('❌ Token kaydetme hatası:', error);
      throw error;
    }
  },

  // Token al
  getToken: async (): Promise<string | null> => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      return token;
    } catch (error) {
      console.error('❌ Token alma hatası:', error);
      return null;
    }
  },

  // User bilgilerini kaydet
  saveUser: async (user: any): Promise<void> => {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
      console.log('✅ User bilgileri kaydedildi');
    } catch (error) {
      console.error('❌ User kaydetme hatası:', error);
      throw error;
    }
  },

  // User bilgilerini al
  getUser: async (): Promise<any | null> => {
    try {
      const userJson = await AsyncStorage.getItem(USER_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch (error) {
      console.error('❌ User alma hatası:', error);
      return null;
    }
  },

  // Logout - Tüm verileri sil
  clearAll: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
      console.log('✅ Auth verileri temizlendi');
    } catch (error) {
      console.error('❌ Temizleme hatası:', error);
      throw error;
    }
  },
};