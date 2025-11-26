import { API_URL } from '@/config/env';
import axios from 'axios';

// Axios instance oluştur
export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 saniye timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// İstek interceptor (her istekten önce çalışır)
apiClient.interceptors.request.use(
  (config) => {
    console.log('📤 API İsteği:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('❌ İstek Hatası:', error);
    return Promise.reject(error);
  }
);

// Yanıt interceptor (her yanıttan sonra çalışır)
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ API Yanıt:', response.config.url, response.status);
    return response;
  },
  (error) => {
    // 401 hatası = Token expire (normal durum, error değil)
    if (error.response?.status === 401) {
      console.log('⚠️ Token expire olmuş veya geçersiz');
    } else {
      // Diğer hatalar
      console.error('❌ API Hatası:', error.response?.status, error.message);
    }
    return Promise.reject(error);
  }
);