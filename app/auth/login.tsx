import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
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
import { loginStyles } from '../../styles/login';

export default function LoginScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  // Email validasyonu
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validasyonu
  const validateForm = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email gerekli';
      isValid = false;
    } else if (!validateEmail(email)) {
      newErrors.email = 'Geçerli bir email girin';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Şifre gerekli';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Şifre en az 6 karakter olmalı';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

 const handleLogin = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    setLoading(true);
    await authService.login({ email, password });
    
    Alert.alert('Başarılı!', 'Giriş yapıldı!');
    router.replace('/(tabs)');
  } catch (error: any) {
    Alert.alert('Hata', error.response?.data?.detail || 'Giriş yapılamadı');
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={loginStyles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={loginStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={loginStyles.logoContainer}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={{ width: 120, height: 120, marginBottom: 16 }}
              resizeMode="contain"
            />
            <Text style={loginStyles.title}>Hoş Geldin!</Text>
            <Text style={loginStyles.subtitle}>
              Hesabına giriş yap ve yıldızlarla bağlantı kur
            </Text>
          </View>

          {/* Form */}
          <View style={loginStyles.form}>
            {/* Email Input */}
            <View style={loginStyles.inputContainer}>
              <Text style={loginStyles.label}>Email</Text>
              <TextInput
                style={[
                  loginStyles.input,
                  errors.email && loginStyles.inputError,
                ]}
                placeholder="ornek@email.com"
                placeholderTextColor={Colors.textMuted}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
              {errors.email ? (
                <Text style={loginStyles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            {/* Password Input */}
            <View style={loginStyles.inputContainer}>
              <Text style={loginStyles.label}>Şifre</Text>
              <TextInput
                style={[
                  loginStyles.input,
                  errors.password && loginStyles.inputError,
                ]}
                placeholder="••••••••"
                placeholderTextColor={Colors.textMuted}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />
              {errors.password ? (
                <Text style={loginStyles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            {/* Şifremi Unuttum */}
            <Pressable style={loginStyles.forgotPassword}>
              <Text style={loginStyles.forgotPasswordText}>
                Şifremi Unuttum
              </Text>
            </Pressable>

            {/* Login Button */}
            <Pressable
              style={[
                loginStyles.button,
                loading && loginStyles.buttonDisabled,
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={Colors.text} />
              ) : (
                <Text style={loginStyles.buttonText}>Giriş Yap</Text>
              )}
            </Pressable>

            {/* Divider */}
            <View style={loginStyles.divider}>
              <View style={loginStyles.dividerLine} />
              <Text style={loginStyles.dividerText}>veya</Text>
              <View style={loginStyles.dividerLine} />
            </View>

            {/* Signup Link */}
            <View style={loginStyles.signupContainer}>
              <Text style={loginStyles.signupText}>Hesabın yok mu?</Text>
              <Pressable onPress={() => router.push('/auth/signup')}>
                <Text style={loginStyles.signupLink}>Kayıt Ol</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}