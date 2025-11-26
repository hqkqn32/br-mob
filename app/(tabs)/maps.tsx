import { mapsStyles } from '@/styles/maps';
import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapsScreen() {
  return (
    <SafeAreaView style={mapsStyles.container} edges={['top', 'bottom']}>
      <Text style={mapsStyles.icon}>🗺️</Text>
      <Text style={mapsStyles.title}>Haritalar</Text>
      <Text style={mapsStyles.subtitle}>
        Kişisel doğum haritası ve astroloji haritaları yakında burada olacak!
      </Text>
    </SafeAreaView>
  );
}