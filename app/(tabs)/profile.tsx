import { TestDataCard } from '@/components/TestDataCard';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { profileStyles } from '@/styles/profile';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Çıkış yapmak istediğinize emin misiniz?',
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/auth/login');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={profileStyles.container} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ padding: 20 }}>
          <Text style={profileStyles.icon}>👤</Text>
          <Text style={profileStyles.title}>Profil</Text>
          <Text style={profileStyles.subtitle}>
            {user?.first_name} {user?.last_name}
          </Text>
          <Text style={{ color: Colors.textSecondary, marginTop: 8 }}>
            {user?.email}
          </Text>
        </View>

        {/* Logout Butonu */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Pressable
            style={{
              backgroundColor: Colors.error,
              padding: 16,
              borderRadius: 12,
              alignItems: 'center',
            }}
            onPress={handleLogout}
          >
            <Text style={{ color: Colors.text, fontWeight: 'bold', fontSize: 16 }}>
              🚪 Çıkış Yap
            </Text>
          </Pressable>
        </View>

        {/* API Test Component */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          <TestDataCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}