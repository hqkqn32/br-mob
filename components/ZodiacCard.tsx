import { Colors, ZodiacColors } from '@/constants/Colors';
import { Zodiac } from '@/constants/Zodiacs';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from './Card';

interface ZodiacCardProps {
  zodiac: Zodiac;
  onPress?: () => void;
}

export const ZodiacCard: React.FC<ZodiacCardProps> = ({ zodiac, onPress }) => {
  // Element rengini al
  const elementColor = Colors[zodiac.element];
  
  // Burç rengini al
  const zodiacColor = ZodiacColors[zodiac.nameEn as keyof typeof ZodiacColors];

  return (
    <Card onPress={onPress}>
      <View style={styles.container}>
        {/* Sol taraf - Emoji */}
        <View style={[styles.emojiContainer, { backgroundColor: zodiacColor + '20' }]}>
          <Text style={styles.emoji}>{zodiac.emoji}</Text>
          <Text style={styles.symbol}>{zodiac.symbol}</Text>
        </View>

        {/* Sağ taraf - Bilgiler */}
        <View style={styles.info}>
          <Text style={styles.name}>{zodiac.name}</Text>
          <Text style={styles.dateRange}>{zodiac.dateRange}</Text>
          <View style={styles.elementRow}>
            <View style={[styles.elementBadge, { backgroundColor: elementColor }]}>
              <Text style={styles.elementText}>
                {zodiac.element === 'fire' && '🔥 Ateş'}
                {zodiac.element === 'earth' && '🌍 Toprak'}
                {zodiac.element === 'air' && '💨 Hava'}
                {zodiac.element === 'water' && '💧 Su'}
              </Text>
            </View>
          </View>
        </View>

        {/* Ok işareti */}
        <Text style={styles.arrow}>›</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emojiContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  emoji: {
    fontSize: 32,
  },
  symbol: {
    fontSize: 16,
    marginTop: 2,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  dateRange: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  elementRow: {
    flexDirection: 'row',
  },
  elementBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  elementText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
  },
  arrow: {
    fontSize: 28,
    color: Colors.textMuted,
    marginLeft: 8,
  },
});