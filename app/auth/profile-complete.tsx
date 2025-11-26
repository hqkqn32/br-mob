import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { authService } from '../../services/api/auth.service';
import { signupStyles } from '../../styles/signup';

export default function ProfileCompleteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [loading, setLoading] = useState(false);
  // Önceki sayfadan gelen veriler
  const firstName = params.first_name as string;
  const lastName = params.last_name as string;
  const email = params.email as string;
  const password = params.password as string;

  // Opsiyonel alanlar
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [gender, setGender] = useState('');

  // Signup işlemi (profil bilgileriyle)
  const handleSignup = async (skipOptional: boolean = false) => {
  try {
    setLoading(true);
    const signupData: any = {
      first_name: firstName,
      last_name: lastName,
      email,
      password,
    };

    if (!skipOptional) {
      if (birthDate) signupData.birth_date = birthDate;
      if (birthTime) signupData.birth_time = birthTime;
      if (birthPlace) signupData.birth_place = birthPlace;
      if (gender) signupData.gender = gender;
    }

    await authService.signup(signupData);

    Alert.alert('Başarılı!', 'Hesabın oluşturuldu!');
    router.replace('/(tabs)');
  } catch (error: any) {
    Alert.alert('Hata', error.response?.data?.detail || 'Kayıt başarısız');
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={signupStyles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={signupStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={signupStyles.header}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>🔮</Text>
            <Text style={signupStyles.title}>Burcunu Öğren</Text>
            <Text style={signupStyles.subtitle}>
              Kişisel astroloji analizleri için doğum bilgilerine ihtiyacımız var
            </Text>
          </View>

          {/* Form */}
          <View style={signupStyles.form}>
            {/* Adım Göstergesi */}
            <View style={{ marginBottom: 24, alignItems: 'center' }}>
              <Text style={{ color: Colors.textSecondary, fontSize: 14 }}>
                Adım 2 / 2
              </Text>
            </View>

            {/* Info Box */}
            <View
              style={{
                backgroundColor: Colors.card,
                padding: 16,
                borderRadius: 12,
                marginBottom: 24,
                borderLeftWidth: 4,
                borderLeftColor: Colors.primary,
              }}
            >
              <Text style={{ color: Colors.text, fontSize: 14, lineHeight: 20 }}>
                💡 Bu bilgiler sayesinde:{'\n'}
                • Günlük kişisel burç yorumları{'\n'}
                • Doğum haritası analizi{'\n'}
                • Kişiye özel astroloji tavsiyeleri alabilirsin
              </Text>
            </View>

            {/* Doğum Tarihi */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>
                Doğum Tarihi{' '}
                <Text style={signupStyles.labelOptional}>(YYYY-MM-DD)</Text>
              </Text>
              <TextInput
                style={signupStyles.input}
                placeholder="1995-03-21"
                placeholderTextColor={Colors.textMuted}
                value={birthDate}
                onChangeText={setBirthDate}
                editable={!loading}
              />
            </View>

            {/* Doğum Saati */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>
                Doğum Saati{' '}
                <Text style={signupStyles.labelOptional}>(HH:MM:SS - Opsiyonel)</Text>
              </Text>
              <TextInput
                style={signupStyles.input}
                placeholder="14:30:00"
                placeholderTextColor={Colors.textMuted}
                value={birthTime}
                onChangeText={setBirthTime}
                editable={!loading}
              />
            </View>

            {/* Doğum Yeri */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>
                Doğum Yeri{' '}
                <Text style={signupStyles.labelOptional}>(Opsiyonel)</Text>
              </Text>
              <TextInput
                style={signupStyles.input}
                placeholder="İstanbul, Türkiye"
                placeholderTextColor={Colors.textMuted}
                value={birthPlace}
                onChangeText={setBirthPlace}
                editable={!loading}
              />
            </View>

            {/* Cinsiyet */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>
                Cinsiyet{' '}
                <Text style={signupStyles.labelOptional}>(Opsiyonel)</Text>
              </Text>
              <TextInput
                style={signupStyles.input}
                placeholder="Erkek / Kadın / Diğer"
                placeholderTextColor={Colors.textMuted}
                value={gender}
                onChangeText={setGender}
                editable={!loading}
              />
            </View>

            {/* Kayıt Ol Butonu */}
            <Pressable
              style={[
                signupStyles.button,
                loading && signupStyles.buttonDisabled,
              ]}
              onPress={() => handleSignup(false)}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={Colors.text} />
              ) : (
                <Text style={signupStyles.buttonText}>Kayıt Ol</Text>
              )}
            </Pressable>

            {/* Şimdi Atla Butonu */}
            <Pressable
              style={signupStyles.skipButton}
              onPress={() => handleSignup(true)}
              disabled={loading}
            >
              <Text style={signupStyles.skipButtonText}>
                Şimdilik atla, sonra eklerim
              </Text>
            </Pressable>

            {/* Geri Dön */}
            <Pressable
              style={{ alignItems: 'center', marginTop: 16 }}
              onPress={() => router.back()}
              disabled={loading}
            >
              <Text style={{ color: Colors.textSecondary, fontSize: 14 }}>
                ← Geri Dön
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}