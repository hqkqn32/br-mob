import { testService } from '@/services/api/test.service';
import { useEffect, useState } from 'react';

export const useTestData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await testService.getFc();
      
      setData(result);
      console.log('✅ Hook: Veri başarıyla alındı', result);
    } catch (err: any) {
      const errorMessage = err.message || 'Bir hata oluştu';
      setError(errorMessage);
      console.error('❌ Hook: Hata oluştu', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []); // Component mount olunca bir kere çalış

  // Manuel refetch için
  const refetch = () => {
    fetchData();
  };

  return {
    data,      // API'den gelen veri
    loading,   // Yükleniyor mu?
    error,     // Hata var mı?
    refetch,   // Tekrar çek
  };
};