import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { signupStyles } from '../../styles/signup';

export default function SignupScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Sadece zorunlu alanlar
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState<any>({});

  // Email validasyonu
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validasyonu
  const validateForm = () => {
    let isValid = true;
    const newErrors: any = {};

    if (!firstName.trim()) {
      newErrors.firstName = 'Ad gerekli';
      isValid = false;
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Soyad gerekli';
      isValid = false;
    }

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

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Şifreler eşleşmiyor';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Devam Et (profil tamamlama sayfasına git)
  const handleContinue = () => {
    if (!validateForm()) {
      return;
    }

    // Verileri parametre olarak gönder
    router.push({
      pathname: '/auth/profile-complete',
      params: {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
      },
    } as any);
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
            <Image
              source={require('../../assets/images/logo.png')}
              style={signupStyles.logo}
              resizeMode="contain"
            />
            <Text style={signupStyles.title}>Hesap Oluştur</Text>
            <Text style={signupStyles.subtitle}>
              Yıldızlarla bağlantı kurmaya başla
            </Text>
          </View>

          {/* Form */}
          <View style={signupStyles.form}>
            {/* Adım Göstergesi */}
            <View style={{ marginBottom: 24, alignItems: 'center' }}>
              <Text style={{ color: Colors.textSecondary, fontSize: 14 }}>
                Adım 1 / 2
              </Text>
            </View>

            {/* Ad & Soyad (Yan Yana) */}
            <View style={signupStyles.row}>
              <View style={[signupStyles.inputContainer, signupStyles.halfInput]}>
                <Text style={signupStyles.label}>Ad</Text>
                <TextInput
                  style={[
                    signupStyles.input,
                    errors.firstName && signupStyles.inputError,
                  ]}
                  placeholder="Adın"
                  placeholderTextColor={Colors.textMuted}
                  value={firstName}
                  onChangeText={(text) => {
                    setFirstName(text);
                    if (errors.firstName) setErrors({ ...errors, firstName: '' });
                  }}
                  autoCapitalize="words"
                  editable={!loading}
                />
                {errors.firstName ? (
                  <Text style={signupStyles.errorText}>{errors.firstName}</Text>
                ) : null}
              </View>

              <View style={[signupStyles.inputContainer, signupStyles.halfInput]}>
                <Text style={signupStyles.label}>Soyad</Text>
                <TextInput
                  style={[
                    signupStyles.input,
                    errors.lastName && signupStyles.inputError,
                  ]}
                  placeholder="Soyadın"
                  placeholderTextColor={Colors.textMuted}
                  value={lastName}
                  onChangeText={(text) => {
                    setLastName(text);
                    if (errors.lastName) setErrors({ ...errors, lastName: '' });
                  }}
                  autoCapitalize="words"
                  editable={!loading}
                />
                {errors.lastName ? (
                  <Text style={signupStyles.errorText}>{errors.lastName}</Text>
                ) : null}
              </View>
            </View>

            {/* Email */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>Email</Text>
              <TextInput
                style={[
                  signupStyles.input,
                  errors.email && signupStyles.inputError,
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
                <Text style={signupStyles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            {/* Şifre */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>Şifre</Text>
              <TextInput
                style={[
                  signupStyles.input,
                  errors.password && signupStyles.inputError,
                ]}
                placeholder="En az 6 karakter"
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
                <Text style={signupStyles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            {/* Şifre Tekrar */}
            <View style={signupStyles.inputContainer}>
              <Text style={signupStyles.label}>Şifre Tekrar</Text>
              <TextInput
                style={[
                  signupStyles.input,
                  errors.confirmPassword && signupStyles.inputError,
                ]}
                placeholder="Şifreni tekrar gir"
                placeholderTextColor={Colors.textMuted}
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword)
                    setErrors({ ...errors, confirmPassword: '' });
                }}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />
              {errors.confirmPassword ? (
                <Text style={signupStyles.errorText}>
                  {errors.confirmPassword}
                </Text>
              ) : null}
            </View>

            {/* Devam Et Butonu */}
            <Pressable
              style={[
                signupStyles.button,
                loading && signupStyles.buttonDisabled,
              ]}
              onPress={handleContinue}
              disabled={loading}
            >
              <Text style={signupStyles.buttonText}>Devam Et →</Text>
            </Pressable>

            {/* Login Link */}
            <View style={signupStyles.loginContainer}>
              <Text style={signupStyles.loginText}>Zaten hesabın var mı?</Text>
              <Pressable onPress={() => router.back()}>
                <Text style={signupStyles.loginLink}>Giriş Yap</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}