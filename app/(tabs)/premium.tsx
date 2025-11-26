import { premiumStyles } from '@/styles/premium';
import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PremiumScreen() {
  return (
    <SafeAreaView style={premiumStyles.container} edges={['top', 'bottom']}>
      <Text style={premiumStyles.icon}>💎</Text>
      <Text style={premiumStyles.title}>Premium</Text>
      <Text style={premiumStyles.subtitle}>
        Premium üyelik paketleri ve özel özellikler yakında burada olacak!
      </Text>
    </SafeAreaView>
  );
}