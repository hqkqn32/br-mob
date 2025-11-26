import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { useAuth } from '../context/AuthContext';

export default function Index() {
  const router = useRouter();
  const { user, loading, checkAuth } = useAuth();

  useEffect(() => {
  const initialize = async () => {
    console.log('🚀 Index: initialize başladı');
    
    // Token kontrolü yap - user'ı al
    const authenticatedUser = await checkAuth();
    
    console.log('👤 authenticatedUser:', authenticatedUser);
    
    // Küçük bir delay
    setTimeout(() => {
      if (authenticatedUser) {
        console.log('✅ Tabs\'a yönlendiriliyor');
        router.replace('/(tabs)');
      } else {
        console.log('⚠️ Login\'e yönlendiriliyor');
        router.replace('/auth/login');
      }
    }, 500);
  };

  initialize();
}, []);

  // Loading ekranı
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.background
    }}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={{ color: Colors.text, marginTop: 16 }}>
        Yükleniyor...
      </Text>
    </View>
  );
}