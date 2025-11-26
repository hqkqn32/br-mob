import { Colors } from '@/constants/Colors';
import { useTestData } from '@/hooks/useTestData';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from './Card';

export const TestDataCard = () => {
  const { data, loading, error, refetch } = useTestData();

  // Loading durumu
  if (loading) {
    return (
      <Card>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Veriler yükleniyor...</Text>
        </View>
      </Card>
    );
  }

  // Hata durumu
  if (error) {
    return (
      <Card>
        <View style={styles.centerContent}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>Hata: {error}</Text>
          <Pressable onPress={refetch} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Tekrar Dene</Text>
          </Pressable>
        </View>
      </Card>
    );
  }

  // Veri var
  return (
    <Card>
      <View style={styles.content}>
        <Text style={styles.title}>API Yanıtı</Text>
        
        {/* Veriyi JSON formatında göster */}
        <View style={styles.dataContainer}>
          <Text style={styles.dataText}>
            {JSON.stringify(data, null, 2)}
          </Text>
        </View>

        {/* Tekrar yükle butonu */}
        <Pressable onPress={refetch} style={styles.refreshButton}>
          <Text style={styles.refreshButtonText}>🔄 Yenile</Text>
        </Pressable>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  centerContent: {
    alignItems: 'center',
    padding: 20,
  },
  content: {
    padding: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: Colors.error,
    textAlign: 'center',
    marginBottom: 16,
  },
  dataContainer: {
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  dataText: {
    fontSize: 14,
    color: Colors.text,
    fontFamily: 'monospace',
  },
  retryButton: {
    backgroundColor: Colors.error,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  refreshButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});