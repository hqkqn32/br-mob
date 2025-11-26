import { ZodiacCard } from '@/components/ZodiacCard';
import { ZODIACS } from '@/constants/Zodiacs';
import { homeStyles } from '@/styles/home';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const handleZodiacPress = (zodiacId: number, zodiacName: string) => {
    console.log('Burç tıklandı:', zodiacId, zodiacName);
    // TODO: Burç detay sayfasına yönlendir
  };

  return (
    <SafeAreaView style={homeStyles.container} edges={['top']}>
      {/* Header */}
      <View style={homeStyles.header}>
        <Text style={homeStyles.greeting}>Merhaba 👋</Text>
        <Text style={homeStyles.title}>Benim Burcum</Text>
        <Text style={homeStyles.subtitle}>
          Burcunu seç, kişisel analizini keşfet
        </Text>
      </View>

      {/* Section Title */}
      <Text style={homeStyles.sectionTitle}>Tüm Burçlar</Text>

      {/* Burç Listesi */}
      <FlatList
        data={ZODIACS}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={homeStyles.listContainer}
        renderItem={({ item }) => (
          <View style={homeStyles.zodiacItem}>
            <ZodiacCard
              zodiac={item}
              onPress={() => handleZodiacPress(item.id, item.name)}
            />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
