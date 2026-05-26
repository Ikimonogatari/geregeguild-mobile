import { View, Text } from 'react-native';
import { levelXpFor } from '../lib/karma';

export function KarmaBar({ xp, level }: { xp: number; level: number }) {
  let consumed = 0;
  for (let l = 1; l < level; l++) consumed += levelXpFor(l);
  const need = levelXpFor(level);
  const into = xp - consumed;
  const pct = Math.min(1, into / need);
  return (
    <View className="gap-1">
      <View className="flex-row justify-between">
        <Text className="text-cream font-heading">Level {level}</Text>
        <Text className="text-muted font-sans text-xs">{into}/{need} karma</Text>
      </View>
      <View className="h-2 bg-ink rounded-full overflow-hidden">
        <View className="h-2 bg-gold" style={{ width: `${pct * 100}%` }} />
      </View>
    </View>
  );
}
