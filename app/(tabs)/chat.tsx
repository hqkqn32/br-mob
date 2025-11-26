import { chatStyles } from '@/styles/chat';
import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatScreen() {
  return (
    <SafeAreaView style={chatStyles.container} edges={['top', 'bottom']}>
      <Text style={chatStyles.icon}>💬</Text>
      <Text style={chatStyles.title}>Sohbet</Text>
      <Text style={chatStyles.subtitle}>
        Yapay zeka destekli astroloji sohbeti yakında burada olacak!
      </Text>
    </SafeAreaView>
  );
}