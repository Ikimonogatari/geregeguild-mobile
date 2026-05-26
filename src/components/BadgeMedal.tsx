import Svg, { Polygon } from 'react-native-svg';
import { View, Text } from 'react-native';

const TIER = {
  bronze: '#A36C2A',
  silver: '#B8B8B8',
  gold: '#C5A059',
  legendary: '#E0C794',
} as const;

export function BadgeMedal({
  tier, label, dim,
}: { tier: keyof typeof TIER; label: string; dim?: boolean }) {
  return (
    <View className="items-center gap-1">
      <Svg width={64} height={72} viewBox="0 0 64 72">
        <Polygon
          points="32,2 60,18 60,54 32,70 4,54 4,18"
          fill={dim ? '#22201C' : TIER[tier]}
          stroke="#C5A059"
          strokeWidth={2}
        />
      </Svg>
      {label ? <Text className="text-cream font-sans text-xs">{label}</Text> : null}
    </View>
  );
}
