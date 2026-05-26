import { useEffect } from 'react';
import { MotiView } from 'moti';
import { Text } from 'react-native';
import * as Haptics from 'expo-haptics';

export function RankUp({ rank }: { rank: string }) {
  useEffect(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)?.catch(() => {});
  }, []);
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1400 }}
      className="bg-charcoal border-2 border-gold rounded-3xl px-6 py-5"
    >
      <Text className="text-gold font-heading text-3xl text-center">{rank}</Text>
      <Text className="text-cream font-sans text-sm text-center mt-1">A new path opens</Text>
    </MotiView>
  );
}
