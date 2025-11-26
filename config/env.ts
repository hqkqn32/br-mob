const ENV_CONFIG = {
  dev: {
    API_URL: 'http://10.100.21.107:8000',
  },
  dev_home:{API_URL:'http://192.168.1.16:8000'},
  prod: {
    API_URL: 'https://api.benimburcum.com', // İleride prod URL'i buraya
  },
};

// Hangi ortamda çalıştığını belirle
const ENV_MODE = 'dev'; // 'dev' veya 'prod'

export const ENV = ENV_CONFIG[ENV_MODE];

// Kullanımı kolay hale getir
export const API_URL = ENV.API_URL;