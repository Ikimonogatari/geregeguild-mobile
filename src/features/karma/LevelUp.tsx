import { MotiView } from 'moti';
import { Text } from 'react-native';

export function LevelUp({ level }: { level: number }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 400 }}
      className="bg-gold rounded-2xl px-4 py-3"
    >
      <Text className="text-charcoal font-heading">Level {level}</Text>
    </MotiView>
  );
}
